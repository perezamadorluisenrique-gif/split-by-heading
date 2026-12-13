import type { Messages } from '../i18n.ts';

const fr: Messages = {
  'command.splitByLevel': 'Diviser la note par titres (choisir le niveau)',
  'command.splitHere': 'Diviser la note ici (titre au-dessus)',
  'command.mergeBack': 'Fusionner les notes liées dans cette note',

  'picker.placeholder': 'Diviser à quel niveau de titre ?',
  'picker.level.one': 'Titre {level} ({count} note)',
  'picker.level.other': 'Titre {level} ({count} notes)',

  'notice.clickUnder': 'Cliquez d\'abord sous un titre.',
  'notice.noHeadings': 'Cette note n\'a aucun titre.',
  'notice.createFailed': 'Impossible de créer les notes : {error}',
  'notice.changedSplit': 'La note a changé pendant la division. Rien n\'a été modifié ; réessayez.',
  'notice.split.one': 'Divisée en {count} note. Annuler ne restaure que la note d\'origine.',
  'notice.split.other': 'Divisée en {count} notes. Annuler ne restaure que la note d\'origine.',
  'notice.noLinkLines': 'Aucune ligne contenant uniquement un lien vers une autre note n\'a été trouvée.',
  'notice.changedMerge': 'La note a changé pendant la fusion. Rien n\'a été modifié ; réessayez.',
  'notice.merged.one': '{count} note fusionnée.',
  'notice.merged.other': '{count} notes fusionnées.',
  'notice.mergedKept.one': '{count} note fusionnée. Les notes fusionnées ont été conservées.',
  'notice.mergedKept.other': '{count} notes fusionnées. Les notes fusionnées ont été conservées.',

  'settings.folder.name': 'Dossier des nouvelles notes',
  'settings.folder.desc': 'Laissez vide pour les créer à côté de la note divisée. Le dossier est créé s\'il n\'existe pas.',
  'settings.folder.placeholder': 'Le même dossier que la note',
  'settings.leave.name': 'Ce que garde la note d\'origine',
  'settings.leave.desc': 'À l\'emplacement d\'une section, la note d\'origine reçoit un lien vers la nouvelle note, une intégration, ou rien.',
  'settings.leave.link': 'Un lien',
  'settings.leave.embed': 'Une intégration',
  'settings.leave.nothing': 'Rien',
  'settings.trash.name': 'Mettre les notes à la corbeille après fusion',
  'settings.trash.desc': 'La commande « Fusionner les notes liées dans cette note » peut mettre à la corbeille les notes fusionnées. Désactivé par défaut.',
};

export default fr;
