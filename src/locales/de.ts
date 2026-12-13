import type { Messages } from '../i18n.ts';

const de: Messages = {
  'command.splitByLevel': 'Notiz nach Überschriften teilen (Ebene wählen)',
  'command.splitHere': 'Notiz hier teilen (Überschrift darüber)',
  'command.mergeBack': 'Verlinkte Notizen wieder in diese Notiz zusammenführen',

  'picker.placeholder': 'Bei welcher Überschriftenebene teilen?',
  'picker.level.one': 'Überschrift {level} ({count} Notiz)',
  'picker.level.other': 'Überschrift {level} ({count} Notizen)',

  'notice.clickUnder': 'Klicke zuerst unter eine Überschrift.',
  'notice.noHeadings': 'Diese Notiz hat keine Überschriften.',
  'notice.createFailed': 'Die Notizen konnten nicht erstellt werden: {error}',
  'notice.changedSplit': 'Die Notiz hat sich während des Teilens geändert. Es wurde nichts geändert; versuche es erneut.',
  'notice.split.one': 'In {count} Notiz geteilt. Rückgängig stellt nur die Ausgangsnotiz wieder her.',
  'notice.split.other': 'In {count} Notizen geteilt. Rückgängig stellt nur die Ausgangsnotiz wieder her.',
  'notice.noLinkLines': 'Es wurden keine Zeilen gefunden, die nur einen Link auf eine andere Notiz enthalten.',
  'notice.changedMerge': 'Die Notiz hat sich während des Zusammenführens geändert. Es wurde nichts geändert; versuche es erneut.',
  'notice.merged.one': '{count} Notiz zusammengeführt.',
  'notice.merged.other': '{count} Notizen zusammengeführt.',
  'notice.mergedKept.one': '{count} Notiz zusammengeführt. Die zusammengeführten Notizen wurden behalten.',
  'notice.mergedKept.other': '{count} Notizen zusammengeführt. Die zusammengeführten Notizen wurden behalten.',

  'settings.folder.name': 'Ordner für die neuen Notizen',
  'settings.folder.desc': 'Leer lassen, um sie neben der geteilten Notiz anzulegen. Der Ordner wird erstellt, falls er nicht existiert.',
  'settings.folder.placeholder': 'Derselbe Ordner wie die Notiz',
  'settings.leave.name': 'Was die Ausgangsnotiz behält',
  'settings.leave.desc': 'An der Stelle eines Abschnitts erhält die Ausgangsnotiz einen Link auf die neue Notiz, eine Einbettung oder nichts.',
  'settings.leave.link': 'Ein Link',
  'settings.leave.embed': 'Eine Einbettung',
  'settings.leave.nothing': 'Nichts',
  'settings.trash.name': 'Notizen nach dem Zusammenführen in den Papierkorb legen',
  'settings.trash.desc': 'Der Befehl „Verlinkte Notizen wieder in diese Notiz zusammenführen“ kann die zusammengeführten Notizen in den Papierkorb legen. Standardmäßig aus.',
};

export default de;
