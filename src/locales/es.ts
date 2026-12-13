import type { Messages } from '../i18n.ts';

const es: Messages = {
  'command.splitByLevel': 'Dividir la nota por encabezados (elegir nivel)',
  'command.splitHere': 'Dividir la nota aquí (encabezado superior)',
  'command.mergeBack': 'Fusionar de nuevo las notas enlazadas en esta nota',

  'picker.placeholder': '¿En qué nivel de encabezado dividir?',
  'picker.level.one': 'Encabezado {level} ({count} nota)',
  'picker.level.other': 'Encabezado {level} ({count} notas)',

  'notice.clickUnder': 'Haz clic primero debajo de un encabezado.',
  'notice.noHeadings': 'Esta nota no tiene encabezados.',
  'notice.createFailed': 'No se pudieron crear las notas: {error}',
  'notice.changedSplit': 'La nota cambió durante la división. No se modificó nada; inténtalo de nuevo.',
  'notice.split.one': 'Dividida en {count} nota. Deshacer solo restaura la nota de origen.',
  'notice.split.other': 'Dividida en {count} notas. Deshacer solo restaura la nota de origen.',
  'notice.noLinkLines': 'No se encontraron líneas con solo un enlace a otra nota.',
  'notice.changedMerge': 'La nota cambió durante la fusión. No se modificó nada; inténtalo de nuevo.',
  'notice.merged.one': '{count} nota fusionada.',
  'notice.merged.other': '{count} notas fusionadas.',
  'notice.mergedKept.one': '{count} nota fusionada. Las notas fusionadas se conservaron.',
  'notice.mergedKept.other': '{count} notas fusionadas. Las notas fusionadas se conservaron.',

  'settings.folder.name': 'Carpeta para las notas nuevas',
  'settings.folder.desc': 'Déjalo vacío para crearlas junto a la nota que se divide. La carpeta se crea si no existe.',
  'settings.folder.placeholder': 'La misma carpeta que la nota',
  'settings.leave.name': 'Qué conserva la nota de origen',
  'settings.leave.desc': 'En el lugar donde estaba una sección, la nota de origen recibe un enlace a la nota nueva, una incrustación o nada.',
  'settings.leave.link': 'Un enlace',
  'settings.leave.embed': 'Una incrustación',
  'settings.leave.nothing': 'Nada',
  'settings.trash.name': 'Enviar las notas a la papelera tras fusionarlas',
  'settings.trash.desc': 'El comando «Fusionar de nuevo las notas enlazadas en esta nota» puede mandar a la papelera las notas que fusionó. Desactivado por defecto.',
};

export default es;
