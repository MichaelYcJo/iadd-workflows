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
  how: How;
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

// The colour a piece of a window's line is drawn in.
export type Tone = 'dim' | 'mut' | 'acc' | 'amb' | 'red' | 'blu' | 'txt';

// A piece of a line of How it works' window: plain text, text in a tone, a
// chip, or a mark drawn for the eye. A mark is hidden from assistive
// technology, and `says` gives the word it stands for in its place.
export type Piece =
  | string
  | { tone: Tone; text: string }
  | { chip: string; tone?: 'ok' | 'warn' }
  | { mark: string; tone?: Tone; says?: string };

// A line of a panel: its pieces, in order. An empty line keeps its height.
export type PanelLine = Piece[];

// The pull request the last panel shows.
export interface MiniPr {
  title: string;
  number: string;
  sub: string;
  checks: { name: string; state: string; key?: boolean }[];
  merge: string;
  mine: string;
}

// One panel of the window: the record it opens, who works at its station,
// what that party reads and writes, and its lines.
export interface Panel {
  path: string;
  who: string;
  reads: string[];
  writes: string[];
  pr?: MiniPr;
  lines: PanelLine[];
}

// One station's own copy. A title written as two parts joins them with a
// `⇄` drawn for the eye, and gives assistive technology the two parts
// joined by `how.and` in its place.
export interface StationCopy {
  role: string;
  title: string | [string, string];
  line: string;
  // The record the station leaves, as its label under the rail.
  record: string;
  // The arrows under the station, in order.
  io: ('reads' | 'readsAll' | 'writes')[];
}

// How it works, the own copy around the island and inside it.
export interface How {
  nav: string;
  eyebrow: string;
  heading: [string, string];
  sub: string;
  specLink: string;
  railLabel: string;
  // The person's lane: its node over the first and over the last station,
  // and its line.
  youFirst: string;
  youLast: string;
  youLine: string;
  // The orchestrator's lane.
  orchName: string;
  orchLine: string;
  stations: StationCopy[];
  and: string;
  io: { reads: string; readsAll: string; writes: string };
  recordsName: string;
  recordsLine: string;
  legend: { you: string; ai: string; script: string };
  branch: string;
  // The run's records in the window's sidebar, each with the station that
  // writes it.
  side: { name: string; at: number }[];
  sideNew: string;
  sideYou: string;
  ctxReads: string;
  ctxWrites: string;
  panels: Panel[];
  captionLead: string;
  caption: string;
  pause: string;
  play: string;
}

// The illustrative run's commit. It names no commit of this repository.
const hash = 'b81d07a';
// The commit the run is based on, and the commit round 1 read, as invented.
const base = '4d2a90c';
const roundOne = '3f9c2e1';

// The pieces a panel's lines are written with.
const dim = (text: string): Piece => ({ tone: 'dim', text });
const mut = (text: string): Piece => ({ tone: 'mut', text });
const acc = (text: string): Piece => ({ tone: 'acc', text });
const amb = (text: string): Piece => ({ tone: 'amb', text });
const red = (text: string): Piece => ({ tone: 'red', text });
const blu = (text: string): Piece => ({ tone: 'blu', text });
const txt = (text: string): Piece => ({ tone: 'txt', text });
const chip = (text: string, tone?: 'ok' | 'warn'): Piece => ({ chip: text, tone });
const arrow: Piece = { mark: '→', tone: 'dim' };
const passed = (says: string): Piece => ({ mark: '✓', tone: 'acc', says });
const failed = (says: string): Piece => ({ mark: '✗', tone: 'red', says });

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
    how: {
      nav: 'How it works',
      eyebrow: 'How it works',
      heading: ['You stand at both ends. ', 'AI carries the middle.'],
      sub: 'No session hands its context to the next. Each one writes a record, and the next session starts from the records. Pick a step to see what it reads and what it leaves.',
      specLink: 'The steps in the specification',
      railLabel: 'The steps of an IADD run, in order',
      youFirst: 'You answer once',
      youLast: 'You merge',
      youLine: 'watch whenever you like, and step in · what you say goes into the records, and the work follows it',
      orchName: 'orchestrator session',
      orchLine: 'puts your questions to you first · checks each agent’s hand-back · takes the work to the pull request',
      stations: [
        {
          role: 'you',
          title: 'The outset',
          line: 'You settle the routing and every open question that needs you, in one sitting.',
          record: 'the answers',
          io: ['writes'],
        },
        {
          role: 'framer',
          title: 'Frame',
          line: 'Writes down what to build and in which phases. Leaves the building to others.',
          record: 'the frame',
          io: ['reads', 'writes'],
        },
        {
          role: 'crafter',
          title: 'Build',
          line: 'Turns the frame into commits, phase by phase, and makes the fixes a review asks for.',
          record: 'commits + claims',
          io: ['reads', 'writes'],
        },
        {
          role: 'proofer',
          title: ['Review', 'fixes'],
          line: 'Reads the diff round after round, the frame first and the craft second. Changes nothing.',
          record: 'round records',
          io: ['reads', 'writes'],
        },
        {
          role: 'scripts',
          title: 'Checks',
          line: 'Tests, lint and the merge check, run as scripts. They answer with an exit code.',
          record: 'passing runs',
          io: ['writes'],
        },
        {
          role: 'inspector',
          title: 'Inspection',
          line: 'Holds every record up to the issue and to the tree at a single commit. Built none of it.',
          record: 'the inspection',
          io: ['readsAll', 'writes'],
        },
        {
          role: 'you',
          title: 'Pull request',
          line: 'The inspection shows on the pull request as a check. You press merge.',
          record: 'the check',
          io: ['reads'],
        },
      ],
      and: ' and ',
      io: { reads: 'reads', readsAll: 'reads all', writes: 'writes' },
      recordsName: 'The thread’s records',
      recordsLine: ' · the issue, its branch and its pull request share them. Each step reads them and adds to them.',
      legend: { you: 'you', ai: 'an independent AI session', script: 'a script' },
      branch: 'feat/42-add-rate-limit',
      side: [
        { name: 'the answers', at: 0 },
        { name: 'the frame', at: 1 },
        { name: 'phase 2', at: 2 },
        { name: 'round 1', at: 3 },
        { name: 'round 2', at: 3 },
        { name: 'passing runs', at: 4 },
        { name: 'the inspection', at: 5 },
      ],
      sideNew: 'new',
      sideYou: 'you',
      ctxReads: 'reads',
      ctxWrites: 'writes',
      panels: [
        {
          path: 'add-rate-limit · the answers',
          who: 'you',
          reads: [],
          writes: ['the answers, one batch'],
          lines: [
            [dim('# Asked together, as you hand the issue over')],
            [amb('Q1'), ' Limit per user or per API key?   ', arrow, ' ', txt('per key')],
            [amb('Q2'), ' What happens over the limit?     ', arrow, ' ', txt('429 + Retry-After')],
            [amb('Q3'), ' Where do the counters live?      ', arrow, ' ', txt('Redis, the existing cluster')],
            [],
            [dim('# Came up later: decided, recorded, never waited on')],
            [blu('Q4'), ' Window size?  ', arrow, ' ', dim('default:'), ' ', txt('60 s sliding'), '  ', dim('why: docs/api/limits.md §2')],
            ['   ', chip('read it any time'), ' ', chip('answer otherwise and it is undone')],
            [],
            [acc('The work starts. From here no question waits for an answer.')],
          ],
        },
        {
          path: 'add-rate-limit · the frame',
          who: 'framer · a fresh session',
          reads: ['issue #42', 'the answers', 'the tree'],
          writes: ['the frame'],
          lines: [
            [dim('# the frame: scope and phases, settled before the build')],
            [txt('Scope')],
            ['  1. middleware ', blu('rateLimit()'), ' on every ', txt('/api'), ' route, not ', txt('/health')],
            ['  2. counter in Redis, key ', amb('rl:{apiKey}:{window}')],
            ['  3. 429 with ', txt('Retry-After'), ', per Q2'],
            [],
            [txt('Phases'), '   ', chip('1 counter'), ' ', chip('2 middleware'), ' ', chip('3 headers')],
            [txt('Grounds'), '  ', mut('docs/api/errors.md §4 · src/server.ts:31')],
            [],
            [dim('The framer stops here. Another session builds to its frame.')],
          ],
        },
        {
          path: 'src/middleware/rate-limit.ts',
          who: 'crafter · a fresh session',
          reads: ['the frame'],
          writes: ['commits', 'phase 2'],
          lines: [
            [dim('# phase 2 of 3: built against the frame')],
            [mut('$'), ' pnpm test rate-limit'],
            ['  ', failed('failed'), ' returns 429 after the 101st request  ', dim('red first')],
            [mut('edit'), ' src/middleware/rate-limit.ts  ', acc('+48'), ' ', red('−2')],
            [mut('$'), ' pnpm test rate-limit'],
            ['  ', passed('passed'), ' returns 429 after the 101st request'],
            ['  ', passed('passed'), ' sets Retry-After to the window’s remainder'],
            [],
            [txt('Claims'), '  ', chip('executed 2', 'ok'), ' ', chip('read 1'), ' ', chip('unverified 0', 'warn')],
            [dim('The crafter reports it built. It does not report it right.')],
          ],
        },
        {
          path: 'add-rate-limit · round 2',
          who: 'proofer · a fresh session',
          reads: ['the frame', 'the diff'],
          writes: ['round 2'],
          lines: [
            [dim('# The proofer reads the diff against the frame, not against the builder’s reasons')],
            [txt('round 1'), ' ', dim(`@ ${roundOne}`), '  ', chip('2 findings', 'warn')],
            ['  ', amb('F1'), ' counter key ignores the window: limits never reset'],
            ['  ', amb('F2'), ' /health is rate-limited; the frame leaves it out'],
            [mut('fix pass'), ' ', arrow, ' ', dim('back to the crafter'), '  ', acc('+12'), ' ', red('−4')],
            [txt('round 2'), ' ', dim(`@ ${hash}`), '  ', chip('0 findings', 'ok')],
            [],
            [dim('The proofer edits nothing. It adds its record, and the crafter makes the fixes.')],
          ],
        },
        {
          path: 'add-rate-limit · passing runs',
          who: 'scripts · no session',
          reads: [`the tree @ ${hash}`],
          writes: ['passing runs'],
          lines: [
            [dim('# Exact questions go to scripts, and the run reads their exit codes')],
            [mut('$'), ' pnpm lint         ', acc('exit 0')],
            [mut('$'), ' pnpm typecheck    ', acc('exit 0')],
            [mut('$'), ' pnpm test         ', acc('214 passed')],
            [mut('$'), ' pnpm build        ', acc('exit 0')],
            [],
            [txt('Recorded'), '  ', chip(`passing runs @ ${hash}`, 'ok')],
            [],
            [dim('No session judges anything here. Judgment is saved for questions of meaning.')],
          ],
        },
        {
          path: 'add-rate-limit · the inspection',
          who: 'inspector · a fresh session',
          reads: ['every record', 'issue #42', `the tree @ ${hash}`],
          writes: ['the inspection'],
          lines: [
            [dim('# the inspection, by a session that took no part in the build')],
            [blu('commit:'), '  ', txt(hash), '     ', blu('base:'), ` ${base}`],
            [blu('Verdict:'), ' ', acc('clear')],
            [],
            [passed('done'), ` issue #42, line by line, against the tree at ${hash}`],
            [passed('done'), ' every party’s record read as a claim, not as a verdict'],
            [passed('done'), ` the checks the run declares: passing at ${hash}`],
            [passed('done'), ' nothing edited but this record'],
            [],
            [dim('Two other verdicts exist: withhold, with the reason, and leave undecided, with the open question.')],
          ],
        },
        {
          path: 'pull request #43',
          who: 'you',
          reads: ['the check', 'the records, if you choose'],
          writes: ['the merge'],
          pr: {
            title: 'feat: rate-limit the public API per key',
            number: '#43',
            sub: 'feat/42-add-rate-limit → main · Closes #42',
            checks: [
              { name: 'test & build', state: '214 passed' },
              { name: 'inspection', state: `cleared @ ${hash}`, key: true },
            ],
            merge: 'Merge pull request',
            mine: 'Yours to press.',
          },
          lines: [
            [dim('The pull request opens only once the inspection is cleared. One more code commit, and the inspection lapses.')],
          ],
        },
      ],
      captionLead: 'An illustrative run.',
      caption: ' Its record names are generic: every product chooses its own, and where to keep them.',
      pause: 'Pause',
      play: 'Play',
    },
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
    how: {
      nav: '진행 방식',
      eyebrow: '진행 방식',
      heading: ['양 끝에는 당신이 있습니다. ', '그 사이는 AI가 맡습니다.'],
      sub: '어떤 세션도 자기 맥락을 다음 세션에 넘기지 않습니다. 세션마다 기록을 남기고, 다음 세션은 그 기록에서 출발합니다. 단계를 하나 골라 무엇을 읽고 무엇을 남기는지 보세요.',
      specLink: '명세에서 단계 보기',
      railLabel: 'IADD 실행의 단계, 순서대로',
      youFirst: '처음에 한 번 답함',
      youLast: '직접 머지',
      youLine: '보고 싶을 때 보고, 필요하면 끼어듦 · 한 말은 기록에 남고 작업은 그 말을 따라감',
      orchName: 'orchestrator 세션',
      orchLine: '처음에 질문을 모아 묻고 · 에이전트가 넘긴 것을 확인하고 · PR까지 작업을 끌고 감',
      stations: [
        {
          role: '사람',
          title: '시작',
          line: '라우팅을 정하고, 당신이 답해야 할 질문에 한자리에서 모두 답합니다.',
          record: '답',
          io: ['writes'],
        },
        {
          role: 'framer',
          title: '설계',
          line: '무엇을 어떤 단계로 만들지 적습니다. 직접 짓지는 않습니다.',
          record: '설계',
          io: ['reads', 'writes'],
        },
        {
          role: 'crafter',
          title: '구현',
          line: '설계를 단계별로 커밋으로 옮기고, 리뷰가 요구한 수정을 합니다.',
          record: '커밋 + 주장',
          io: ['reads', 'writes'],
        },
        {
          role: 'proofer',
          title: ['리뷰', '수정'],
          line: '라운드마다 diff를 읽되, 설계에 맞는지부터 보고 품질은 그 뒤에 봅니다. 아무것도 고치지 않습니다.',
          record: '라운드 기록',
          io: ['reads', 'writes'],
        },
        {
          role: '스크립트',
          title: '검사',
          line: '테스트, 린트, 머지 검사를 스크립트가 돌리고, 종료 코드로 답합니다.',
          record: '통과한 실행',
          io: ['writes'],
        },
        {
          role: 'inspector',
          title: '검수',
          line: '커밋 하나를 두고 모든 기록을 이슈와 트리에 맞춰 봅니다. 만든 것은 하나도 없습니다.',
          record: '검수',
          io: ['readsAll', 'writes'],
        },
        {
          role: '사람',
          title: 'PR',
          line: '검수 결과가 PR에 검사로 뜨고, 머지 버튼은 당신이 누릅니다.',
          record: 'PR 검사',
          io: ['reads'],
        },
      ],
      and: '와 ',
      io: { reads: '읽음', readsAll: '모두 읽음', writes: '씀' },
      recordsName: 'thread의 기록',
      recordsLine: ' · 이슈와 브랜치, PR이 함께 쓰는 기록입니다. 단계마다 이것을 읽고 덧붙입니다.',
      legend: { you: '사람', ai: '독립된 AI 세션', script: '스크립트' },
      branch: 'feat/42-add-rate-limit',
      side: [
        { name: '답', at: 0 },
        { name: '설계', at: 1 },
        { name: '단계 2', at: 2 },
        { name: '라운드 1', at: 3 },
        { name: '라운드 2', at: 3 },
        { name: '통과한 실행', at: 4 },
        { name: '검수', at: 5 },
      ],
      sideNew: '새로',
      sideYou: '사람',
      ctxReads: '읽음',
      ctxWrites: '씀',
      panels: [
        {
          path: 'add-rate-limit · 답',
          who: '사람',
          reads: [],
          writes: ['답, 한 묶음'],
          lines: [
            [dim('# 이슈를 맡기면서 한 번에 받은 질문')],
            [amb('Q1'), ' 사용자별로 제한할까, API 키별로 제한할까?  ', arrow, ' ', txt('API 키별')],
            [amb('Q2'), ' 한도를 넘으면 어떻게 할까?               ', arrow, ' ', txt('429 + Retry-After')],
            [amb('Q3'), ' 카운터는 어디에 둘까?                    ', arrow, ' ', txt('Redis, 지금 쓰는 클러스터')],
            [],
            [dim('# 나중에 생긴 질문: 정하고, 기록하고, 기다리지 않음')],
            [blu('Q4'), ' 윈도 크기는?  ', arrow, ' ', dim('기본값:'), ' ', txt('60초 슬라이딩'), '  ', dim('근거: docs/api/limits.md §2')],
            ['   ', chip('언제든 읽을 수 있음'), ' ', chip('다르게 답하면 되돌림')],
            [],
            [acc('작업이 시작됩니다. 이제 어떤 질문도 답을 기다리지 않습니다.')],
          ],
        },
        {
          path: 'add-rate-limit · 설계',
          who: 'framer · 새 세션',
          reads: ['이슈 #42', '답', '트리'],
          writes: ['설계'],
          lines: [
            [dim('# 설계: 짓기 전에 정해 둔 범위와 단계')],
            [txt('범위')],
            ['  1. 모든 ', txt('/api'), ' 라우트에 미들웨어 ', blu('rateLimit()'), ', ', txt('/health'), '는 빼고'],
            ['  2. Redis에 카운터, 키는 ', amb('rl:{apiKey}:{window}')],
            ['  3. Q2에 따라 ', txt('Retry-After'), '를 붙인 429'],
            [],
            [txt('단계'), '   ', chip('1 카운터'), ' ', chip('2 미들웨어'), ' ', chip('3 헤더')],
            [txt('근거'), '   ', mut('docs/api/errors.md §4 · src/server.ts:31')],
            [],
            [dim('framer는 여기서 멈춥니다. 이 설계대로 짓는 것은 다른 세션입니다.')],
          ],
        },
        {
          path: 'src/middleware/rate-limit.ts',
          who: 'crafter · 새 세션',
          reads: ['설계'],
          writes: ['커밋', '단계 2'],
          lines: [
            [dim('# 세 단계 가운데 2단계: 설계대로 지음')],
            [mut('$'), ' pnpm test rate-limit'],
            ['  ', failed('실패'), ' 101번째 요청부터 429를 돌려준다  ', dim('먼저 실패를 봄')],
            [mut('수정'), ' src/middleware/rate-limit.ts  ', acc('+48'), ' ', red('−2')],
            [mut('$'), ' pnpm test rate-limit'],
            ['  ', passed('통과'), ' 101번째 요청부터 429를 돌려준다'],
            ['  ', passed('통과'), ' Retry-After를 윈도의 남은 시간으로 둔다'],
            [],
            [txt('주장'), '  ', chip('executed 2', 'ok'), ' ', chip('read 1'), ' ', chip('unverified 0', 'warn')],
            [dim('crafter는 다 지었다고 보고합니다. 맞게 지었다고는 말하지 않습니다.')],
          ],
        },
        {
          path: 'add-rate-limit · 라운드 2',
          who: 'proofer · 새 세션',
          reads: ['설계', 'diff'],
          writes: ['라운드 2'],
          lines: [
            [dim('# proofer는 만든 쪽의 이유가 아니라 설계에 비춰 diff를 읽음')],
            [txt('라운드 1'), ' ', dim(`@ ${roundOne}`), '  ', chip('지적 2건', 'warn')],
            ['  ', amb('F1'), ' 카운터 키가 윈도를 보지 않아 한도가 초기화되지 않음'],
            ['  ', amb('F2'), ' /health에도 제한이 걸림. 설계는 이것을 뺐음'],
            [mut('수정 패스'), ' ', arrow, ' ', dim('crafter에게 돌아감'), '  ', acc('+12'), ' ', red('−4')],
            [txt('라운드 2'), ' ', dim(`@ ${hash}`), '  ', chip('지적 0건', 'ok')],
            [],
            [dim('proofer는 아무것도 고치지 않습니다. 자기 기록을 더할 뿐이고, 수정은 crafter가 합니다.')],
          ],
        },
        {
          path: 'add-rate-limit · 통과한 실행',
          who: '스크립트 · 세션 없음',
          reads: [`트리 @ ${hash}`],
          writes: ['통과한 실행'],
          lines: [
            [dim('# 답이 정확히 나오는 질문은 스크립트에 맡기고, 종료 코드를 읽음')],
            [mut('$'), ' pnpm lint         ', acc('exit 0')],
            [mut('$'), ' pnpm typecheck    ', acc('exit 0')],
            [mut('$'), ' pnpm test         ', acc('214 passed')],
            [mut('$'), ' pnpm build        ', acc('exit 0')],
            [],
            [txt('기록'), '  ', chip(`통과한 실행 @ ${hash}`, 'ok')],
            [],
            [dim('여기서는 어떤 세션도 판단하지 않습니다. 판단은 뜻을 따져야 하는 질문에 아껴 씁니다.')],
          ],
        },
        {
          path: 'add-rate-limit · 검수',
          who: 'inspector · 새 세션',
          reads: ['모든 기록', '이슈 #42', `트리 @ ${hash}`],
          writes: ['검수'],
          lines: [
            [dim('# 검수: 만드는 데 끼지 않은 세션이 씀')],
            [blu('commit:'), '  ', txt(hash), '     ', blu('base:'), ` ${base}`],
            [blu('Verdict:'), ' ', acc('clear')],
            [],
            [passed('확인'), ` 이슈 #42를 한 줄씩, ${hash}의 트리에 비춰 봄`],
            [passed('확인'), ' 모든 기록을 판정으로 믿지 않고 주장으로 확인함'],
            [passed('확인'), ` 이 실행이 정한 검사가 ${hash}에서 통과함`],
            [passed('확인'), ' 이 기록 말고는 아무것도 고치지 않음'],
            [],
            [dim('판정은 둘 더 있습니다. 까닭을 함께 적는 보류와, 열린 질문을 함께 적는 정하지 못함입니다.')],
          ],
        },
        {
          path: 'pull request #43',
          who: '사람',
          reads: ['검사', '원하면 기록도'],
          writes: ['머지'],
          pr: {
            title: 'feat: rate-limit the public API per key',
            number: '#43',
            sub: 'feat/42-add-rate-limit → main · Closes #42',
            checks: [
              { name: 'test & build', state: '214개 통과' },
              { name: '검수', state: `합격 @ ${hash}`, key: true },
            ],
            merge: 'Merge pull request',
            mine: '누르는 건 당신입니다.',
          },
          lines: [[dim('검수가 합격이어야 PR이 열립니다. 코드 커밋을 하나 더 올리면 검수는 효력을 잃습니다.')]],
        },
      ],
      captionLead: '예시 실행입니다.',
      caption: ' 여기 쓴 기록 이름은 설명을 위한 것이고, 기록을 부르는 이름과 두는 곳은 제품마다 다릅니다.',
      pause: '멈춤',
      play: '재생',
    },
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
