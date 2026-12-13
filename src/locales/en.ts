// The source of the message keys and the fallback language. Every other file in
// this folder must have exactly these keys and the same {placeholders}; the
// build fails on a missing or extra key and `tests/i18n.test.ts` checks the rest.
// Generated from obsidian-dev/tools/i18n/catalogs/<plugin>.txt by catalogs.mjs.
const en = {
  // Commands
  'command.splitByLevel': 'Split note by headings (pick level)',
  'command.splitHere': 'Split note here (heading above)',
  'command.mergeBack': 'Merge linked notes back into this note',

  // Level picker
  'picker.placeholder': 'Split at which heading level?',
  'picker.level.one': 'Heading {level} ({count} note)',
  'picker.level.other': 'Heading {level} ({count} notes)',

  // Notices
  'notice.clickUnder': 'Click under a heading first.',
  'notice.noHeadings': 'This note has no headings.',
  'notice.createFailed': 'Could not create the notes: {error}',
  'notice.changedSplit': 'The note changed while splitting. Nothing was changed; try again.',
  'notice.split.one': 'Split into {count} note. Undo restores the source note only.',
  'notice.split.other': 'Split into {count} notes. Undo restores the source note only.',
  'notice.noLinkLines': 'No lines with only a link to another note were found.',
  'notice.changedMerge': 'The note changed while merging. Nothing was changed; try again.',
  'notice.merged.one': 'Merged {count} note.',
  'notice.merged.other': 'Merged {count} notes.',
  'notice.mergedKept.one': 'Merged {count} note. The merged notes were kept.',
  'notice.mergedKept.other': 'Merged {count} notes. The merged notes were kept.',

  // Settings
  'settings.folder.name': 'Folder for the new notes',
  'settings.folder.desc': 'Leave empty to create them next to the note being split. The folder is created if it does not exist.',
  'settings.folder.placeholder': 'Same folder as the note',
  'settings.leave.name': 'What the source note keeps',
  'settings.leave.desc': 'Where a section was, the source gets a link to the new note, an embed of it, or nothing.',
  'settings.leave.link': 'A link',
  'settings.leave.embed': 'An embed',
  'settings.leave.nothing': 'Nothing',
  'settings.trash.name': 'Trash notes after merging them back',
  'settings.trash.desc': 'The command "Merge linked notes back into this note" can move the notes it merged to the trash. Off by default.',
} as const;

export default en;
