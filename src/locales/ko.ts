import type { Messages } from '../i18n.ts';

const ko: Messages = {
  'command.splitByLevel': '제목으로 노트 나누기 (수준 선택)',
  'command.splitHere': '여기서 노트 나누기 (위의 제목)',
  'command.mergeBack': '연결된 노트를 이 노트로 다시 병합',

  'picker.placeholder': '어느 제목 수준에서 나눌까요?',
  'picker.level.one': '제목 {level} (노트 {count}개)',
  'picker.level.other': '제목 {level} (노트 {count}개)',

  'notice.clickUnder': '먼저 제목 아래를 클릭하세요.',
  'notice.noHeadings': '이 노트에는 제목이 없습니다.',
  'notice.createFailed': '노트를 만들 수 없습니다: {error}',
  'notice.changedSplit': '나누는 동안 노트가 바뀌었습니다. 아무것도 변경되지 않았으니 다시 시도하세요.',
  'notice.split.one': '노트 {count}개로 나눴습니다. 실행 취소하면 원본 노트만 복원됩니다.',
  'notice.split.other': '노트 {count}개로 나눴습니다. 실행 취소하면 원본 노트만 복원됩니다.',
  'notice.noLinkLines': '다른 노트로의 링크만 있는 줄이 없습니다.',
  'notice.changedMerge': '병합하는 동안 노트가 바뀌었습니다. 아무것도 변경되지 않았으니 다시 시도하세요.',
  'notice.merged.one': '노트 {count}개를 병합했습니다.',
  'notice.merged.other': '노트 {count}개를 병합했습니다.',
  'notice.mergedKept.one': '노트 {count}개를 병합했습니다. 병합된 노트는 그대로 두었습니다.',
  'notice.mergedKept.other': '노트 {count}개를 병합했습니다. 병합된 노트는 그대로 두었습니다.',

  'settings.folder.name': '새 노트 폴더',
  'settings.folder.desc': '비워 두면 나누는 노트 옆에 만듭니다. 폴더가 없으면 새로 만듭니다.',
  'settings.folder.placeholder': '노트와 같은 폴더',
  'settings.leave.name': '원본 노트에 남기는 것',
  'settings.leave.desc': '섹션이 있던 자리에 새 노트로의 링크나 임베드를 넣거나, 아무것도 넣지 않습니다.',
  'settings.leave.link': '링크',
  'settings.leave.embed': '임베드',
  'settings.leave.nothing': '없음',
  'settings.trash.name': '병합 후 노트를 휴지통으로 이동',
  'settings.trash.desc': '"연결된 노트를 이 노트로 다시 병합" 명령은 병합한 노트를 휴지통으로 옮길 수 있습니다. 기본값은 꺼짐입니다.',
};

export default ko;
