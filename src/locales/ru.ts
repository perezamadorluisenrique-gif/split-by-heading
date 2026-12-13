import type { Messages } from '../i18n.ts';

const ru: Messages = {
  'command.splitByLevel': 'Разделить заметку по заголовкам (выбрать уровень)',
  'command.splitHere': 'Разделить заметку здесь (заголовок выше)',
  'command.mergeBack': 'Вернуть связанные заметки в эту заметку',

  'picker.placeholder': 'По какому уровню заголовков разделить?',
  'picker.level.one': 'Заголовок {level} (заметок: {count})',
  'picker.level.other': 'Заголовок {level} (заметок: {count})',

  'notice.clickUnder': 'Сначала щёлкните под заголовком.',
  'notice.noHeadings': 'В этой заметке нет заголовков.',
  'notice.createFailed': 'Не удалось создать заметки: {error}',
  'notice.changedSplit': 'Заметка изменилась во время разделения. Ничего не изменено; попробуйте ещё раз.',
  'notice.split.one': 'Разделено на заметок: {count}. Отмена восстанавливает только исходную заметку.',
  'notice.split.other': 'Разделено на заметок: {count}. Отмена восстанавливает только исходную заметку.',
  'notice.noLinkLines': 'Не найдено строк, содержащих только ссылку на другую заметку.',
  'notice.changedMerge': 'Заметка изменилась во время объединения. Ничего не изменено; попробуйте ещё раз.',
  'notice.merged.one': 'Объединено заметок: {count}.',
  'notice.merged.other': 'Объединено заметок: {count}.',
  'notice.mergedKept.one': 'Объединено заметок: {count}. Объединённые заметки сохранены.',
  'notice.mergedKept.other': 'Объединено заметок: {count}. Объединённые заметки сохранены.',

  'settings.folder.name': 'Папка для новых заметок',
  'settings.folder.desc': 'Оставьте пустым, чтобы создавать их рядом с разделяемой заметкой. Если папки нет, она будет создана.',
  'settings.folder.placeholder': 'Та же папка, что и у заметки',
  'settings.leave.name': 'Что остаётся в исходной заметке',
  'settings.leave.desc': 'На месте раздела в исходной заметке появится ссылка на новую заметку, встраивание или ничего.',
  'settings.leave.link': 'Ссылка',
  'settings.leave.embed': 'Встраивание',
  'settings.leave.nothing': 'Ничего',
  'settings.trash.name': 'Отправлять заметки в корзину после объединения',
  'settings.trash.desc': 'Команда «Вернуть связанные заметки в эту заметку» может отправлять объединённые заметки в корзину. По умолчанию выключено.',
};

export default ru;
