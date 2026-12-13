import type { Messages } from '../i18n.ts';

const ptBR: Messages = {
  'command.splitByLevel': 'Dividir a nota por títulos (escolher nível)',
  'command.splitHere': 'Dividir a nota aqui (título acima)',
  'command.mergeBack': 'Mesclar as notas vinculadas de volta nesta nota',

  'picker.placeholder': 'Dividir em qual nível de título?',
  'picker.level.one': 'Título {level} ({count} nota)',
  'picker.level.other': 'Título {level} ({count} notas)',

  'notice.clickUnder': 'Clique primeiro abaixo de um título.',
  'notice.noHeadings': 'Esta nota não tem títulos.',
  'notice.createFailed': 'Não foi possível criar as notas: {error}',
  'notice.changedSplit': 'A nota mudou durante a divisão. Nada foi alterado; tente de novo.',
  'notice.split.one': 'Dividida em {count} nota. Desfazer restaura apenas a nota de origem.',
  'notice.split.other': 'Dividida em {count} notas. Desfazer restaura apenas a nota de origem.',
  'notice.noLinkLines': 'Nenhuma linha com apenas um link para outra nota foi encontrada.',
  'notice.changedMerge': 'A nota mudou durante a mesclagem. Nada foi alterado; tente de novo.',
  'notice.merged.one': '{count} nota mesclada.',
  'notice.merged.other': '{count} notas mescladas.',
  'notice.mergedKept.one': '{count} nota mesclada. As notas mescladas foram mantidas.',
  'notice.mergedKept.other': '{count} notas mescladas. As notas mescladas foram mantidas.',

  'settings.folder.name': 'Pasta das novas notas',
  'settings.folder.desc': 'Deixe vazio para criá-las ao lado da nota dividida. A pasta é criada se não existir.',
  'settings.folder.placeholder': 'A mesma pasta da nota',
  'settings.leave.name': 'O que a nota de origem mantém',
  'settings.leave.desc': 'No lugar onde havia uma seção, a nota de origem recebe um link para a nova nota, uma incorporação ou nada.',
  'settings.leave.link': 'Um link',
  'settings.leave.embed': 'Uma incorporação',
  'settings.leave.nothing': 'Nada',
  'settings.trash.name': 'Enviar as notas para a lixeira após mesclá-las',
  'settings.trash.desc': 'O comando "Mesclar as notas vinculadas de volta nesta nota" pode enviar para a lixeira as notas mescladas. Desativado por padrão.',
};

export default ptBR;
