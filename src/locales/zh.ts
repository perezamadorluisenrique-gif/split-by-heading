import type { Messages } from '../i18n.ts';

const zh: Messages = {
  'command.splitByLevel': '按标题拆分笔记（选择级别）',
  'command.splitHere': '在此处拆分笔记（上方标题）',
  'command.mergeBack': '将链接的笔记合并回此笔记',

  'picker.placeholder': '按哪一级标题拆分？',
  'picker.level.one': '{level} 级标题（{count} 篇笔记）',
  'picker.level.other': '{level} 级标题（{count} 篇笔记）',

  'notice.clickUnder': '请先点击某个标题下方。',
  'notice.noHeadings': '此笔记没有标题。',
  'notice.createFailed': '无法创建笔记：{error}',
  'notice.changedSplit': '拆分过程中笔记发生了变化。未做任何更改，请重试。',
  'notice.split.one': '已拆分为 {count} 篇笔记。撤销只会恢复源笔记。',
  'notice.split.other': '已拆分为 {count} 篇笔记。撤销只会恢复源笔记。',
  'notice.noLinkLines': '没有找到仅包含指向其他笔记的链接的行。',
  'notice.changedMerge': '合并过程中笔记发生了变化。未做任何更改，请重试。',
  'notice.merged.one': '已合并 {count} 篇笔记。',
  'notice.merged.other': '已合并 {count} 篇笔记。',
  'notice.mergedKept.one': '已合并 {count} 篇笔记。被合并的笔记已保留。',
  'notice.mergedKept.other': '已合并 {count} 篇笔记。被合并的笔记已保留。',

  'settings.folder.name': '新笔记的文件夹',
  'settings.folder.desc': '留空则在被拆分的笔记旁边创建。如果文件夹不存在会自动创建。',
  'settings.folder.placeholder': '与笔记相同的文件夹',
  'settings.leave.name': '源笔记保留什么',
  'settings.leave.desc': '在原来某一节所在的位置，源笔记会放入指向新笔记的链接、嵌入，或什么都不放。',
  'settings.leave.link': '链接',
  'settings.leave.embed': '嵌入',
  'settings.leave.nothing': '无',
  'settings.trash.name': '合并后将笔记移到回收站',
  'settings.trash.desc': '命令“将链接的笔记合并回此笔记”可以把已合并的笔记移到回收站。默认关闭。',
};

export default zh;
