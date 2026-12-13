import type { Messages } from '../i18n.ts';

const ja: Messages = {
  'command.splitByLevel': '見出しでノートを分割（レベルを選択）',
  'command.splitHere': 'ここでノートを分割（直上の見出し）',
  'command.mergeBack': 'リンク先のノートをこのノートに統合',

  'picker.placeholder': 'どの見出しレベルで分割しますか？',
  'picker.level.one': '見出し {level}（ノート {count} 件）',
  'picker.level.other': '見出し {level}（ノート {count} 件）',

  'notice.clickUnder': '先に見出しの下をクリックしてください。',
  'notice.noHeadings': 'このノートには見出しがありません。',
  'notice.createFailed': 'ノートを作成できませんでした：{error}',
  'notice.changedSplit': '分割中にノートが変更されました。何も変更されていません。もう一度お試しください。',
  'notice.split.one': '{count} 件のノートに分割しました。元に戻すと元のノートだけが復元されます。',
  'notice.split.other': '{count} 件のノートに分割しました。元に戻すと元のノートだけが復元されます。',
  'notice.noLinkLines': '他のノートへのリンクだけの行は見つかりませんでした。',
  'notice.changedMerge': '統合中にノートが変更されました。何も変更されていません。もう一度お試しください。',
  'notice.merged.one': '{count} 件のノートを統合しました。',
  'notice.merged.other': '{count} 件のノートを統合しました。',
  'notice.mergedKept.one': '{count} 件のノートを統合しました。統合したノートは残してあります。',
  'notice.mergedKept.other': '{count} 件のノートを統合しました。統合したノートは残してあります。',

  'settings.folder.name': '新しいノートのフォルダー',
  'settings.folder.desc': '空欄の場合は、分割するノートと同じ場所に作成します。フォルダーがなければ作成されます。',
  'settings.folder.placeholder': 'ノートと同じフォルダー',
  'settings.leave.name': '元のノートに残すもの',
  'settings.leave.desc': 'セクションがあった場所に、新しいノートへのリンク、埋め込み、または何も残しません。',
  'settings.leave.link': 'リンク',
  'settings.leave.embed': '埋め込み',
  'settings.leave.nothing': 'なし',
  'settings.trash.name': '統合後にノートをゴミ箱へ移動',
  'settings.trash.desc': 'コマンド「リンク先のノートをこのノートに統合」は、統合したノートをゴミ箱へ移動できます。既定ではオフです。',
};

export default ja;
