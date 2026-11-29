// Every string the site writes itself, one object per language: the labels,
// the own copy around what the page reads from `spec/`, and the illustrative
// pull request of the hero. A line that says what IADD is or does restates
// the specification as merged into this branch and copies no sentence of it.
// No string states how many items the specification holds: the page counts
// them and writes the number through `count`. No string names a version.
// The Korean object is written as Korean is written, and keeps record
// names, commands and commit hashes as the English object has them.
import type { Lang } from '../lib/spec';

// One session of the hero's card: its agent, what it did, and what it did not.
export interface Session {
  role: string;
  did: string;
  not: string;
  id: string;
}

export interface Strings {
  languageName: string;
  languageShort: string;
  skipToContent: string;
  primaryNav: string;
  switchLanguage: string;
  github: string;
  issues: string;
  readSpecShort: string;
  readSpec: string;
  viewOnGithub: string;
  // The hero.
  pillTag: string;
  lede: { before: string; strong: string; after: string };
  // The line under the hero's buttons: `under.before`, each product's name
  // followed by `listSeparator`, then `under.after`.
  under: { before: string; after: string };
  // The stat row's own items; the number of the invariants follows them.
  stats: { value: string; label: string }[];
  invariantsLabel: string;
  card: {
    alt: string;
    top: string;
    branch: string;
    title: string;
    number: string;
    sub: string;
    outsetHead: string;
    you: string;
    outset: string;
    outsetAfter: string;
    sessionsHead: string;
    sessions: Session[];
    checksHead: string;
    checks: { name: string; state: string; key?: boolean }[];
    merge: string;
    mine: string;
  };
  // The product strip.
  stripLead: (products: number) => string;
  stripSpec: string;
  // The final call to action.
  finalRead: string;
  finalReadNote: string;
  // The footer.
  footerSpec: string;
  footerProducts: string;
  footerRepository: string;
  domain: string;
  notFoundTitle: string;
  notFoundHome: string;
}

// The illustrative run's commit. It names no commit of this repository.
const hash = 'b81d07a';

const sentenceStart = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

const englishNumbers = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
// The form a Korean number takes before a counter, as in `두 가지`.
const koreanNumbers = ['', '한', '두', '세', '네', '다섯', '여섯', '일곱', '여덟', '아홉', '열', '열한', '열두'];

// A number of the specification's items, as the language writes it in a
// phrase: a word where the language has one, and a numeral beyond.
export function count(lang: Lang, n: number): string {
  const words = lang === 'en' ? englishNumbers : koreanNumbers;
  return words[n] || String(n);
}

// What stands after the item at `index` of `length` in a list written out
// in a line: `a, b and c` in English, and `a, b, c` in Korean, where the
// particle after the last item belongs to the sentence.
export function listSeparator(lang: Lang, index: number, length: number): string {
  if (index >= length - 1) return '';
  if (lang === 'en') return index === length - 2 ? ' and ' : ', ';
  return ', ';
}

export const ui: Record<Lang, Strings> = {
  en: {
    languageName: 'English',
    languageShort: 'EN',
    skipToContent: 'Skip to content',
    primaryNav: 'Site',
    switchLanguage: 'Language',
    github: 'GitHub',
    issues: 'Issues',
    readSpecShort: 'Read the spec',
    readSpec: 'Read the specification',
    viewOnGithub: 'View on GitHub',
    pillTag: 'A method, not a tool',
    lede: {
      before: 'IADD is a way to build software with AI. ',
      strong: 'Separate sessions frame, build, review and inspect',
      after: ' each change, and each judges only work it did not do. You answer once at the start, and you merge.',
    },
    under: { before: 'Independent AI-Driven Development · runs today in ', after: '' },
    stats: [
      { value: '0', label: 'self-approvals' },
      { value: '1', label: 'batch of questions' },
      { value: '1', label: 'commit per inspection' },
    ],
    invariantsLabel: 'invariants',
    card: {
      alt: `A pull request at the end of an IADD run. You answered three questions at the outset. Four separate sessions framed, built, reviewed and inspected the change. The inspection check is cleared at commit ${hash}. The merge is yours.`,
      top: 'pull request #43',
      branch: 'feat/42-add-rate-limit → main',
      title: 'feat: rate-limit the public API per key',
      number: '#43',
      sub: 'Closes #42 · 3 phases · 2 review rounds',
      outsetHead: 'At the outset',
      you: 'you',
      outset: 'Answered 3 questions, in one batch',
      outsetAfter: 'nothing waited on you after',
      sessionsHead: 'Four sessions, no shared context',
      sessions: [
        { role: 'framer', did: 'Drew the frame', not: 'built none of it', id: 'session 1' },
        { role: 'crafter', did: 'Built to the frame', not: 'cleared none of it', id: 'session 2' },
        { role: 'proofer', did: 'Reviewed the diff, 2 rounds', not: 'edited none of it', id: 'session 3' },
        { role: 'inspector', did: 'Inspected one commit', not: 'built none of it', id: 'session 4' },
      ],
      checksHead: 'Checks',
      checks: [
        { name: 'test & build', state: `passed @ ${hash}` },
        { name: 'inspection', state: `cleared @ ${hash}`, key: true },
      ],
      merge: 'Merge pull request',
      mine: 'No agent of the run merges. This one is yours.',
    },
    stripLead: (n) => `${sentenceStart(count('en', n))} ${n === 1 ? 'product runs' : 'products run'} IADD today`,
    stripSpec: 'The specification is open on GitHub',
    finalRead: 'Read the method',
    finalReadNote: 'one document',
    footerSpec: 'Specification',
    footerProducts: 'Products',
    footerRepository: 'Source',
    domain: 'iadd.akmaios.com',
    notFoundTitle: 'Page not found',
    notFoundHome: 'Go to the home page',
  },
  ko: {
    languageName: '한국어',
    languageShort: '한국어',
    skipToContent: '본문으로 건너뛰기',
    primaryNav: '사이트',
    switchLanguage: '언어',
    github: 'GitHub',
    issues: '이슈',
    readSpecShort: '명세 읽기',
    readSpec: '명세 읽기',
    viewOnGithub: 'GitHub에서 보기',
    pillTag: '도구가 아니라 방법',
    lede: {
      before: 'IADD는 AI와 함께 소프트웨어를 만드는 방법입니다. 변경마다 ',
      strong: '서로 다른 세션이 설계하고, 만들고, 리뷰하고, 검수하며',
      after: ', 세션마다 자기가 하지 않은 작업만 판단합니다. 질문에는 처음에 한 번 답하고, 머지는 직접 합니다.',
    },
    under: { before: 'Independent AI-Driven Development · 지금 ', after: '에서 쓸 수 있습니다' },
    stats: [
      { value: '0', label: '자기 승인' },
      { value: '1', label: '질문 묶음' },
      { value: '1', label: '검수가 보는 커밋' },
    ],
    invariantsLabel: '불변식',
    card: {
      alt: `IADD로 끝까지 간 PR입니다. 처음에 질문 세 개에 답했고, 서로 다른 네 세션이 변경을 설계하고, 만들고, 리뷰하고, 검수했습니다. 검수 검사는 커밋 ${hash}에서 합격입니다. 머지는 당신이 합니다.`,
      top: 'pull request #43',
      branch: 'feat/42-add-rate-limit → main',
      title: 'feat: rate-limit the public API per key',
      number: '#43',
      sub: 'Closes #42 · 단계 3개 · 리뷰 2라운드',
      outsetHead: '시작할 때',
      you: '사람',
      outset: '질문 3개에 한 번에 답함',
      outsetAfter: '그 뒤로 기다린 일 없음',
      sessionsHead: '세션 넷, 맥락은 나누지 않음',
      sessions: [
        { role: 'framer', did: '설계를 그림', not: '만들지는 않음', id: '세션 1' },
        { role: 'crafter', did: '설계대로 만듦', not: '합격시키지는 않음', id: '세션 2' },
        { role: 'proofer', did: 'diff를 두 라운드 리뷰함', not: '고치지는 않음', id: '세션 3' },
        { role: 'inspector', did: '커밋 하나를 검수함', not: '만든 것은 없음', id: '세션 4' },
      ],
      checksHead: '검사',
      checks: [
        { name: 'test & build', state: `통과 @ ${hash}` },
        { name: '검수', state: `합격 @ ${hash}`, key: true },
      ],
      merge: 'Merge pull request',
      mine: '실행에 참여한 에이전트는 머지하지 않습니다. 누르는 건 당신입니다.',
    },
    stripLead: (n) => `IADD를 바탕으로 만든 제품 ${count('ko', n)} 가지`,
    stripSpec: '명세는 GitHub에 공개되어 있습니다',
    finalRead: '방법 읽기',
    finalReadNote: '문서 하나',
    footerSpec: '명세',
    footerProducts: '제품',
    footerRepository: '소스',
    domain: 'iadd.akmaios.com',
    notFoundTitle: '페이지를 찾을 수 없습니다',
    notFoundHome: '첫 페이지로 가기',
  },
};

// Where each language's home page is served.
export const homePath: Record<Lang, string> = { en: '/', ko: '/ko/' };
