import { Editor, FuzzySuggestModal, Notice, Plugin, PluginSettingTab, Setting, normalizePath } from 'obsidian';
import type { App, MarkdownFileInfo, MarkdownView, SettingDefinitionItem, TFile } from 'obsidian';

import { buildChanges, findLinkLines, levelCounts, mergeBody, mergedSection, noteContent, noteNames, sectionAt, sectionsAtLevel } from './src/logic.ts';
import type { Leave, Section } from './src/logic.ts';
import { t as tr } from './src/i18n.ts';
import { moreDefinitions, renderMore } from './src/more-link.ts';

interface SplitSettings {
  /** Folder for the new notes; empty means the folder of the note being split. */
  folder: string;
  /** What the source keeps where a section was. */
  leave: Leave;
  /** After merging notes back, move the merged notes to the trash. */
  trashMerged: boolean;
}

const DEFAULT_SETTINGS: SplitSettings = { folder: '', leave: 'link', trashMerged: false };

/** Pick the heading level to split at. */
class LevelPicker extends FuzzySuggestModal<number> {
  constructor(
    app: App,
    private counts: Map<number, number>,
    private choose: (level: number) => void,
  ) {
    super(app);
    this.setPlaceholder(tr('picker.placeholder'));
  }
  getItems(): number[] {
    return [...this.counts.keys()];
  }
  getItemText(level: number): string {
    const n = this.counts.get(level) ?? 0;
    return tr(n === 1 ? 'picker.level.one' : 'picker.level.other', { level, count: n });
  }
  onChooseItem(level: number): void {
    this.choose(level);
  }
}

export default class SplitByHeadingPlugin extends Plugin {
  settings: SplitSettings = { ...DEFAULT_SETTINGS };

  async onload() {
    this.settings = { ...DEFAULT_SETTINGS, ...((await this.loadData()) as Partial<SplitSettings> | null) };
    this.addSettingTab(new SplitSettingTab(this.app, this));

    this.addCommand({
      id: 'split-by-level',
      name: tr('command.splitByLevel'),
      icon: 'split',
      editorCallback: (editor, ctx) => this.pickLevel(editor, ctx),
    });
    this.addCommand({
      id: 'split-here',
      name: tr('command.splitHere'),
      icon: 'scissors',
      editorCallback: (editor, ctx) => {
        const text = editor.getValue();
        const section = sectionAt(text, editor.posToOffset(editor.getCursor()));
        if (!section) {
          new Notice(tr('notice.clickUnder'));
          return;
        }
        void this.split(editor, ctx, [section]);
      },
    });
    this.addCommand({
      id: 'merge-back',
      name: tr('command.mergeBack'),
      icon: 'merge',
      editorCallback: (editor, ctx) => void this.mergeBack(editor, ctx),
    });
  }

  private pickLevel(editor: Editor, ctx: MarkdownView | MarkdownFileInfo) {
    const counts = levelCounts(editor.getValue());
    if (counts.size === 0) {
      new Notice(tr('notice.noHeadings'));
      return;
    }
    const run = (level: number) => void this.split(editor, ctx, sectionsAtLevel(editor.getValue(), level));
    if (counts.size === 1) run([...counts.keys()][0]);
    else new LevelPicker(this.app, counts, run).open();
  }

  /** Creates one note per section, then replaces the sections in the source in one editor transaction. */
  private async split(editor: Editor, ctx: MarkdownView | MarkdownFileInfo, sections: Section[]) {
    const source = ctx.file;
    if (!source || sections.length === 0) return;
    const original = editor.getValue();
    const vault = this.app.vault;

    const folder = this.settings.folder.trim() ? normalizePath(this.settings.folder.trim()) : (source.parent?.path ?? '/');
    const inRoot = folder === '/' || folder === '';
    const pathOf = (name: string) => normalizePath(inRoot ? `${name}.md` : `${folder}/${name}.md`);
    const taken = new Set(vault.getAllLoadedFiles().map((f) => f.path.toLowerCase()));
    const names = noteNames(
      sections.map((s) => s.title),
      // Case-insensitive: on Windows and macOS "intro.md" collides with an existing "Intro.md".
      (name) => taken.has(pathOf(name).toLowerCase()),
    );

    const created: TFile[] = [];
    try {
      if (!inRoot && !vault.getAbstractFileByPath(folder)) await vault.createFolder(folder);
      for (let i = 0; i < sections.length; i++) created.push(await vault.create(pathOf(names[i]), noteContent(sections[i])));
    } catch (e) {
      await this.discard(created);
      new Notice(tr('notice.createFailed', { error: e instanceof Error ? e.message : String(e) }));
      return;
    }

    // The note may have been edited while the files were being created: do not apply stale offsets.
    if (editor.getValue() !== original) {
      await this.discard(created);
      new Notice(tr('notice.changedSplit'));
      return;
    }

    const links = created.map((f) => this.app.fileManager.generateMarkdownLink(f, source.path));
    const changes = buildChanges(original, sections, links, this.settings.leave);
    editor.transaction({
      changes: changes.map((c) => ({ from: editor.offsetToPos(c.from), to: editor.offsetToPos(c.to), text: c.insert })),
    });
    new Notice(tr(created.length === 1 ? 'notice.split.one' : 'notice.split.other', { count: created.length }));
  }

  /** Replaces each line that is only a link or embed of a note with that note under a heading, in one editor transaction. */
  private async mergeBack(editor: Editor, ctx: MarkdownView | MarkdownFileInfo) {
    const source = ctx.file;
    if (!source) return;
    const original = editor.getValue();
    const sel = editor.listSelections()[0];
    const a = editor.posToOffset(sel.anchor);
    const b = editor.posToOffset(sel.head);
    // With a selection only its lines are merged; with none, the whole note.
    const lines = a === b ? findLinkLines(original) : findLinkLines(original, Math.min(a, b), Math.max(a, b));

    const used: TFile[] = [];
    const changes: { from: number; to: number; insert: string }[] = [];
    for (const l of lines) {
      const file = this.app.metadataCache.getFirstLinkpathDest(l.target, source.path);
      if (!file || file.extension !== 'md' || file.path === source.path) continue;
      const body = mergeBody(await this.app.vault.cachedRead(file));
      changes.push({ from: l.from, to: l.to, insert: mergedSection(l.level, file.basename, body) });
      used.push(file);
    }
    if (changes.length === 0) {
      new Notice(tr('notice.noLinkLines'));
      return;
    }
    if (editor.getValue() !== original) {
      new Notice(tr('notice.changedMerge'));
      return;
    }
    editor.transaction({
      changes: changes.map((c) => ({ from: editor.offsetToPos(c.from), to: editor.offsetToPos(c.to), text: c.insert })),
    });
    if (this.settings.trashMerged) await this.discard([...new Set(used)]);
    new Notice(tr(`notice.merged${this.settings.trashMerged ? '' : 'Kept'}.${changes.length === 1 ? 'one' : 'other'}` as 'notice.merged.one', { count: changes.length }));
  }

  private async discard(files: TFile[]) {
    for (const f of files) {
      try {
        await this.app.fileManager.trashFile(f);
      } catch {
        // Nothing more to do: the file stays and the user sees it.
      }
    }
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }
}

const text = () => ({
  folder: { name: tr('settings.folder.name'), desc: tr('settings.folder.desc') },
  leave: { name: tr('settings.leave.name'), desc: tr('settings.leave.desc') },
  trash: { name: tr('settings.trash.name'), desc: tr('settings.trash.desc') },
});
const leaveOptions = () => ({ link: tr('settings.leave.link'), embed: tr('settings.leave.embed'), nothing: tr('settings.leave.nothing') });

class SplitSettingTab extends PluginSettingTab {
  constructor(
    app: App,
    private plugin: SplitByHeadingPlugin,
  ) {
    super(app, plugin);
  }

  /** Obsidian 1.13+ draws and searches the tab from these; older versions call `display()`. */
  getSettingDefinitions(): SettingDefinitionItem[] {
    return [
      { ...text().folder, control: { type: 'text', key: 'folder', defaultValue: DEFAULT_SETTINGS.folder, placeholder: tr('settings.folder.placeholder') } },
      { ...text().leave, control: { type: 'dropdown', key: 'leave', defaultValue: DEFAULT_SETTINGS.leave, options: leaveOptions() } },
      { ...text().trash, control: { type: 'toggle', key: 'trashMerged', defaultValue: DEFAULT_SETTINGS.trashMerged } },
      ...(moreDefinitions() as SettingDefinitionItem[]),
    ];
  }

  getControlValue(key: string): unknown {
    return (this.plugin.settings as unknown as Record<string, unknown>)[key];
  }

  async setControlValue(key: string, value: unknown): Promise<void> {
    Object.assign(this.plugin.settings, { [key]: value });
    await this.plugin.saveSettings();
  }

  display(): void {
    const { containerEl } = this;
    containerEl.empty();
    new Setting(containerEl)
      .setName(text().folder.name)
      .setDesc(text().folder.desc)
      .addText((t) =>
        t
          .setPlaceholder(tr('settings.folder.placeholder'))
          .setValue(this.plugin.settings.folder)
          .onChange((v) => this.setControlValue('folder', v)),
      );
    new Setting(containerEl)
      .setName(text().leave.name)
      .setDesc(text().leave.desc)
      .addDropdown((d) =>
        d
          .addOptions(leaveOptions())
          .setValue(this.plugin.settings.leave)
          .onChange((v) => this.setControlValue('leave', v)),
      );
    new Setting(containerEl)
      .setName(text().trash.name)
      .setDesc(text().trash.desc)
      .addToggle((t) => t.setValue(this.plugin.settings.trashMerged).onChange((v) => this.setControlValue('trashMerged', v)));
    renderMore(this.containerEl, (el) => new Setting(el));
  }
}
