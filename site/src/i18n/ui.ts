// Every string the site writes itself, one object per language: the labels,
// the own copy around what the page reads from `spec/`, and what the page
// draws as illustration: the hero's pull request, How it works' run, Why's
// two panels and One commit's graph. A line that says what IADD is or does
// restates the specification as merged into this branch and copies no
// sentence of it. Nor is it a near copy of one: a line that shares two or
// more of a sentence's content words neither keeps them in the sentence's
// clause and word order with no more than two content words changed, nor
// repeats one of its clauses of five words or more. It says the thing in a
// structure of its own.
// No string states how many items the specification holds: the page counts
// them and writes the number through `count`. No string names a version.
// The Korean object is written as Korean is written, and keeps record
// names, commands and commit hashes as the English object has them. It
// addresses the reader without a pronoun, or as 사람 as the specification
// does, and never as 당신.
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
  // The outcome line, in two tones: the final call to action's heading, and
  // the opening of the hero's lede, joined as plain text. The hero's own
  // heading is the method's name, which the page reads from the
  // specification's title.
  headline: [string, string];
  pillTag: string;
  // The rest of the hero's lede, which follows the outcome line and says
  // nothing it says.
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
  why: Why;
  // Your part, after How it works: an own heading in two tones, and a body that says
  // what the person's part becomes: a line beside the heading, each part
  // with its title, and how the part grows.
  yourPart: {
    nav: string;
    eyebrow: string;
    heading: [string, string];
    body: {
      intro: string;
      parts: { title: string; text: string }[];
      grows: { lead: string; text: string };
    };
    specLink: string;
  };
  commit: Commit;
  differs: Head;
  invariants: Counted & { keyChip: string };
  principles: { heading: (n: number) => [string, string]; specLink: string };
  products: Counted & { note: string };
  faq: Faq;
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
  // The block on principle 1 after the island: the own line that follows
  // principle 1's lead, which the page reads, and two paragraphs, each with
  // its lead.
  undo: { after: string; paragraphs: { lead: string; text: string }[] };
}

// A line of one of Why's boxes: text, with a piece set as code where it has
// one, and drawn brighter where it is the step the box ends on.
export interface BoxItem {
  before: string;
  code?: string;
  after?: string;
  hot?: boolean;
}

// One of Why's boxes of context: its caption, its lines, and what it ends in.
export interface Box {
  cap: string[];
  items: BoxItem[];
  out: string;
  outTone: 'ok' | 'warn' | 'bad';
}

// One of Why's two panels: its title, its chip, and the line under it.
export interface VersusPanel {
  title: string;
  chip: string;
  boxes: Box[];
  footLead: string;
  foot: string;
}

// Why, the own copy around the heading and the reasons it reads. Its two
// panels are illustrative.
export interface Why {
  nav: string;
  eyebrow: string;
  sub: string;
  specLink: string;
  one: VersusPanel;
  many: VersusPanel;
  // What stands between the many panel's two boxes, from top to bottom; the
  // middle one is drawn with an arrow after it.
  gap: [string, string, string];
}

export interface Chip {
  text: string;
  tone?: 'ok' | 'warn' | 'bad';
}

// A commit of One commit's illustrative graph. It shows one chip for each of
// the states, in their order, and stands only in the states whose chip is
// not null.
export interface GraphCommit {
  sha: string;
  message: string;
  path: string;
  inspected?: boolean;
  chips: (Chip | null)[];
}

// One commit, the own copy around the states the island reads. The graph,
// its commits and each state's verdict are illustrative.
export interface Commit {
  nav: string;
  eyebrow: string;
  heading: [string, string];
  sub: string;
  specLink: string;
  statesLabel: string;
  branch: string;
  note: string;
  commits: GraphCommit[];
  // Each state's verdict line and what the state allows, in the states'
  // order.
  verdicts: { title: string; line: string; gate: string }[];
}

// A section's own heading, sub-line and link to its section of the
// specification.
export interface Head {
  eyebrow: string;
  heading: [string, string];
  sub: string;
  specLink: string;
}

// The same, for a section whose heading states a number of the
// specification's items: the heading takes that number.
export interface Counted {
  nav: string;
  eyebrow: string;
  heading: (n: number) => [string, string];
  sub: string;
  specLink: string;
}

export interface Faq {
  nav: string;
  eyebrow: string;
  heading: string;
  // The sub-line: `before`, a link to each file of the specification by its
  // language's name, joined by `between`, then `after`.
  sub: { before: string; between: string; after: string };
  // An answer that points to Your part in place of restating it ends in a
  // link to the section: `yourPart.text`, then `yourPart.after`. One that
  // points to the specification's sub-section on what a cleared inspection
  // promises ends in `promises.text`, linked there, then `promises.after`.
  items: {
    q: string;
    a: string;
    yourPart?: { text: string; after: string };
    promises?: { text: string; after: string };
  }[];
}

// The illustrative run's commit. It names no commit of this repository.
const hash = 'b81d07a';
// The commit the run is based on, and the commit round 1 read, as invented.
const base = '4d2a90c';
const roundOne = '3f9c2e1';
// One commit's graph: a commit after the inspected one that touches the
// closing records alone, and one that touches code. Both invented.
const closing = 'e02a9c4';
const later = '7d1f3b0';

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
    headline: ['Hand it over. ', 'Separate AI sessions take it to a PR.'],
    pillTag: 'the one rule under all of it',
    lede: {
      before: 'You answer what only you can, once, at the start. ',
      strong: 'Every stage, from framing to inspection, is checked by someone who didn’t do it',
      after: ', and nothing stalls on a question. The release merge is yours.',
    },
    under: { before: 'Runs today in ', after: '' },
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
      outsetAfter: 'no question waited after that',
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
      mine: 'The agents stop here. This button is yours.',
    },
    stripLead: (n) => `Built on IADD today: ${count('en', n)} ${n === 1 ? 'product' : 'products'}`,
    stripSpec: 'The full spec is open on GitHub',
    how: {
      nav: 'How it works',
      eyebrow: 'How it works',
      heading: ['Issue in. PR out. ', 'No session checks its own step.'],
      sub: 'Sessions never share context. Each one leaves a record, and the next starts cold, from the records. Pick a step to see what it reads and what it writes.',
      specLink: 'The steps in the specification',
      railLabel: 'The steps of an IADD run, in order',
      youFirst: 'You answer once',
      youLast: 'You merge or delegate',
      youLine: 'watch any time, step in any time · what you say goes on record, and the work follows it',
      orchName: 'orchestrator session',
      orchLine: 'puts your questions to you first · checks each agent’s hand-back · takes the work to the pull request',
      stations: [
        {
          role: 'you',
          title: 'The outset',
          line: 'Pick the route and answer what only you can. One sitting, and the work is under way.',
          record: 'the answers',
          io: ['writes'],
        },
        {
          role: 'framer',
          title: 'Frame',
          line: 'Decides what gets built, and in which phases. Builds none of it.',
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
          line: 'Reads the diff in rounds: does it match the frame, then is it good. Changes nothing.',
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
          line: 'The final call. Holds every record up to the issue and the tree at a single commit. Built none of it.',
          record: 'the inspection',
          io: ['readsAll', 'writes'],
        },
        {
          role: 'you',
          title: 'Pull request',
          line: "A check on the pull request carries the inspection's verdict. Merging, or delegating the merge, is yours.",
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
            [acc('The work starts. From here on, it doesn’t stop to ask.')],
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
            [dim('The crafter says “built”. Saying “right” is another session’s job.')],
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
            [dim('Clearing is not the only verdict: a withheld verdict carries its reason, and an undecided one its open question.')],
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
      undo: {
        after: 'Undoing a wrong call is cheaper than waiting for the right one.',
        paragraphs: [
          {
            lead: 'A later question is decided, not parked.',
            text: ' The AI settles it from the code and the policy, writes down the question, its choice and the reason, and keeps going. Read it whenever you like; answer differently and the choice is reversed.',
          },
          {
            lead: 'Nothing stops. One kind of action waits.',
            text: ' Even a call that’s hard to undo gets made: the AI picks the most reversible option and flags it for you to read before you merge. What waits for you is anything that leaves your machine: deploying, publishing, writing to an outside service, sending a message, pushing to a branch you merge. The AI gets each one ready and hands it to you, and the run keeps moving toward its pull request.',
          },
        ],
      },
    },
    why: {
      nav: 'Why',
      eyebrow: 'Why',
      sub: 'If you have to re-check every step, the AI saved you nothing. The fix isn’t a smarter model. It’s a second session that never saw the first one’s reasoning.',
      specLink: 'Why, in the specification',
      one: {
        title: 'One session',
        chip: 'self-approved',
        boxes: [
          {
            cap: ['one context', 'grows every step'],
            items: [
              { before: 'chose the key ', code: 'rl:{apiKey}' },
              { before: 'wrote rate-limit.ts' },
              { before: 'holds the reason for every choice' },
              { before: 're-reads its own result…', hot: true },
            ],
            out: '“Looks good to me. Done.”',
            outTone: 'bad',
          },
        ],
        footLead: 'It grades the result with the same reasons that produced it.',
        foot: ' The limits never reset, and no one is in a position to notice.',
      },
      many: {
        title: 'Independent sessions',
        chip: 'checked by another',
        boxes: [
          {
            cap: ['crafter'],
            items: [{ before: 'chose the key ', code: 'rl:{apiKey}' }, { before: 'wrote rate-limit.ts' }],
            out: 'hands back a claim',
            outTone: 'ok',
          },
          {
            cap: ['proofer'],
            items: [{ before: 'opens the frame and the diff' }, { before: 'has none of the builder’s reasons' }],
            out: 'F1: limits never reset',
            outTone: 'warn',
          },
        ],
        footLead: 'The proofer has only the records and the tree to go on.',
        foot: ' So the reset the builder never questioned is the first thing it finds.',
      },
      gap: ['no shared context', 'records', 'the tree at a commit'],
    },
    yourPart: {
      nav: 'Your part',
      eyebrow: 'Your part',
      heading: ['AI takes what it does better. ', 'You get better at handing it over.'],
      body: {
        intro: 'Handing the work over doesn’t shrink your part. It moves to two places: what every session starts from, and the release merge, which no session makes for you.',
        parts: [
          { title: 'The issue', text: 'What you want and why, written for a session that has none of your context.' },
          { title: 'The answers up front', text: 'One batch, one sitting. What you settle there, no session has to guess at later.' },
          {
            title: 'The source documents',
            text: 'Your policy and your rules. Every call in the run rests on them, so the sharper they are, the better each run lands.',
          },
          { title: 'The merge', text: 'The records and the inspection are in front of you, and whether it merges is your call. You can let a run merge a cleared pull request into an integration branch you named up front, but a release only ships when you merge it yourself.' },
        ],
        grows: {
          lead: 'It grows with what you learn.',
          text: 'A sharper issue, guidance a session can act on, a closer read of what a run left behind: each one is learned. Keep learning, and what you hand over comes back better.',
        },
      },
      specLink: 'What the specification asks of you',
    },
    commit: {
      nav: 'One commit',
      eyebrow: 'One commit',
      heading: ['Cleared at one commit. ', 'Push code past it, and the verdict lapses.'],
      sub: 'No “it passed last week”. Every inspection carries the hash of the commit it read, and whoever opens the pull request sees whether it still stands.',
      specLink: 'The states in the specification',
      statesLabel: 'The states of an inspection',
      branch: 'feat/42-add-rate-limit',
      note: 'an illustrative branch',
      commits: [
        {
          sha: roundOne,
          message: 'feat: rate-limit middleware',
          path: 'src/middleware/rate-limit.ts',
          chips: [{ text: 'round 1' }, { text: 'round 1' }, { text: 'round 1' }],
        },
        {
          sha: hash,
          message: 'fix: key the counter by window',
          path: 'src/middleware/rate-limit.ts',
          inspected: true,
          chips: [{ text: 'inspected', tone: 'ok' }, { text: 'inspected' }, { text: 'withheld', tone: 'warn' }],
        },
        {
          sha: closing,
          message: 'chore: close the thread',
          path: 'the closing records only',
          chips: [{ text: 'does not lapse it' }, { text: 'does not lapse it' }, null],
        },
        {
          sha: later,
          message: 'chore: tweak the limit',
          path: 'src/config/limits.ts',
          chips: [null, { text: 'touches code', tone: 'bad' }, null],
        },
      ],
      verdicts: [
        {
          title: `inspection · cleared @ ${hash}`,
          line: 'The commit after it touched the closing records alone.',
          gate: 'you may merge',
        },
        {
          title: 'inspection · lapsed',
          line: `${later} touched a path outside the closing records, so the work needs a new inspection.`,
          gate: 'check fails',
        },
        {
          title: 'inspection · not cleared',
          line: 'The inspector withheld it and gave its reason. The work opens no pull request until a new inspection clears it.',
          gate: 'no pull request',
        },
      ],
    },
    differs: {
      eyebrow: 'How IADD differs',
      heading: ['An AI has the last word. ', 'Just not the one that wrote the code.'],
      sub: 'In the methods compared here, the last call lands on you, or on the agent that wrote the code. IADD gives it to a session that took no part in the build. Releases still go out only when you merge.',
      specLink: 'The comparison in the specification',
    },
    invariants: {
      nav: 'Invariants',
      eyebrow: 'The invariants',
      heading: (n) => [`${sentenceStart(count('en', n))} things no IADD workflow `, 'gets to skip.'],
      sub: 'Break one and it isn’t IADD. Everything else is the product’s call.',
      specLink: 'The invariants in the specification',
      keyChip: 'held by a mechanism',
    },
    principles: {
      heading: (n) => [`${sentenceStart(count('en', n))} principles `, 'behind them'],
      specLink: 'Read them in full',
    },
    products: {
      nav: 'Products',
      eyebrow: 'Products',
      heading: (n) => ['A method, not a tool. ', `${sentenceStart(count('en', n))} ${n === 1 ? 'product puts' : 'products put'} it to work.`],
      sub: 'Each picks its own harness, workflow and records, and writes them down in its own documents.',
      specLink: 'The products in the specification',
      note: 'Beyond the invariants, each product decides for itself what to adopt, and an edit to the specification obliges none of them to follow.',
    },
    faq: {
      nav: 'FAQ',
      eyebrow: 'FAQ',
      heading: 'Questions, answered',
      sub: { before: 'The specification is one document. Read it in full, in ', between: ' or ', after: '.' },
      items: [
        {
          q: 'Does “independent” mean no one is watching?',
          a: 'No. Think of an independent audit: the party that judges is not the party that did the work. You can look in on the run whenever you like and redirect it. Your word goes into the records, and the run follows it.',
        },
        {
          q: 'Do the sessions need different models?',
          a: 'No. Each session starts fresh from the records, so what keeps it independent is the context it does not share, not the model it runs. Sending a step to another model adds that model’s independence on top.',
        },
        {
          q: 'What if the AI makes the wrong call while I’m away?',
          a: 'Every call it makes is on record: the question, the choice, the reason. Answer differently and the choice is undone, and the work follows your answer. Redoing a wrong default costs less than stalling the work until you reply.',
        },
        {
          q: 'If an AI gives the final verdict, what is left for me?',
          a: 'What’s left is the merge into a release. No session makes it for you. More in ',
          yourPart: { text: 'Your part', after: '.' },
        },
        {
          q: 'Does a cleared inspection mean the work has no bugs?',
          a: 'No. It means a session that did none of the work checked every record against the code at one commit and found nothing that contradicts it, and the declared checks passed there. What it leaves out is listed in ',
          promises: { text: 'the specification', after: '.' },
        },
        {
          q: 'Can the inspector fix what it finds?',
          a: 'No. Whoever reviews or inspects leaves the tree as it found it and adds only its record. What the inspector hands back is a verdict: the work cleared, or a reason or an open question that keeps it from being cleared.',
        },
        {
          q: 'Is IADD a tool I install?',
          a: 'No, IADD is the method. What you install is a product built on it, and each product defines its own workflow and records. The ones running today are listed above.',
        },
      ],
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
    headline: ['이슈를 맡기면, ', '서로 독립된 AI가 PR까지 완주합니다.'],
    pillTag: '이 모든 것을 받치는 규칙 하나',
    lede: {
      before: '처음에 한 번, 사람만 답할 수 있는 질문에 답하면 됩니다. ',
      strong: '설계부터 검수까지 모든 단계는 그 일을 하지 않은 쪽이 확인하고',
      after: ' 질문 때문에 작업이 멈추지 않습니다. 릴리스 머지는 사람의 몫입니다.',
    },
    under: { before: '지금 ', after: '에서 쓸 수 있습니다' },
    stats: [
      { value: '0', label: '셀프 승인' },
      { value: '1', label: '질문은 처음 한 번' },
      { value: '1', label: '검수가 묶이는 커밋' },
    ],
    invariantsLabel: '불변식',
    card: {
      alt: `IADD로 PR까지 온 작업입니다. 처음에 질문 세 개에 답했고, 서로 독립된 네 세션이 설계, 구현, 리뷰, 검수를 나눠 맡았습니다. 검수 검사는 커밋 ${hash}에서 합격입니다. 머지는 사람이 합니다.`,
      top: 'pull request #43',
      branch: 'feat/42-add-rate-limit → main',
      title: 'feat: rate-limit the public API per key',
      number: '#43',
      sub: 'Closes #42 · 단계 3개 · 리뷰 2라운드',
      outsetHead: '시작할 때',
      you: '사람',
      outset: '질문 3개에 한 번에 답함',
      outsetAfter: '그 뒤로 기다린 질문 없음',
      sessionsHead: '세션 넷, 맥락은 각자',
      sessions: [
        { role: 'framer', did: '설계함', not: '구현은 안 함', id: '세션 1' },
        { role: 'crafter', did: '설계대로 구현', not: '합격 판정은 안 함', id: '세션 2' },
        { role: 'proofer', did: 'diff 리뷰 2라운드', not: '코드는 안 고침', id: '세션 3' },
        { role: 'inspector', did: '커밋 하나를 검수', not: '만든 코드 없음', id: '세션 4' },
      ],
      checksHead: '검사',
      checks: [
        { name: 'test & build', state: `통과 @ ${hash}` },
        { name: '검수', state: `합격 @ ${hash}`, key: true },
      ],
      merge: 'Merge pull request',
      mine: '에이전트는 여기까지입니다. 이 버튼은 사람이 누릅니다.',
    },
    stripLead: (n) => `IADD 위에서 이미 돌아가는 제품 ${count('ko', n)} 가지`,
    stripSpec: '명세 전문은 GitHub에 열려 있습니다',
    how: {
      nav: '작동 방식',
      eyebrow: '작동 방식',
      heading: ['이슈를 넣으면, 검수에 합격한 PR이 나옵니다. ', '단계마다 만든 세션과 보는 세션이 다릅니다.'],
      sub: '세션끼리는 맥락을 주고받지 않습니다. 각자 기록을 남기고, 다음 세션은 그 기록에서 새로 시작합니다. 단계를 눌러 무엇을 읽고 무엇을 남기는지 확인해 보세요.',
      specLink: '명세에서 단계 보기',
      railLabel: 'IADD 실행의 단계, 순서대로',
      youFirst: '처음 한 번만 답함',
      youLast: '머지 또는 위임',
      youLine: '보고 싶을 때 보고, 필요하면 끼어듦 · 한 말은 기록에 남고 작업은 그 말을 따라감',
      orchName: 'orchestrator 세션',
      orchLine: '처음에 질문을 모아 묻고 · 에이전트가 넘긴 것을 확인하고 · PR까지 작업을 끌고 감',
      stations: [
        {
          role: '사람',
          title: '시작',
          line: '라우팅을 정하고, 직접 답해야 하는 질문을 한자리에서 끝냅니다. 그러면 작업이 출발합니다.',
          record: '답',
          io: ['writes'],
        },
        {
          role: 'framer',
          title: '설계',
          line: '무엇을 어떤 단계로 만들지 정합니다. 구현에는 손대지 않습니다.',
          record: '설계',
          io: ['reads', 'writes'],
        },
        {
          role: 'crafter',
          title: '구현',
          line: '설계를 단계별 커밋으로 옮기고, 리뷰에서 나온 지적을 고칩니다.',
          record: '커밋 + 주장',
          io: ['reads', 'writes'],
        },
        {
          role: 'proofer',
          title: ['리뷰', '수정'],
          line: '라운드를 돌며 diff를 읽습니다. 설계대로인지가 먼저, 품질은 그다음입니다. 코드는 한 줄도 고치지 않습니다.',
          record: '라운드 기록',
          io: ['reads', 'writes'],
        },
        {
          role: '스크립트',
          title: '검사',
          line: '테스트, 린트, 머지 검사는 스크립트가 돌립니다. 답은 종료 코드입니다.',
          record: '통과한 실행',
          io: ['writes'],
        },
        {
          role: 'inspector',
          title: '검수',
          line: '최종 판정입니다. 커밋 하나를 놓고 모든 기록을 이슈와 트리에 대조합니다. 만든 코드는 한 줄도 없습니다.',
          record: '검수',
          io: ['readsAll', 'writes'],
        },
        {
          role: '사람',
          title: 'PR',
          line: 'PR에 뜬 검사 하나가 검수 결과를 알려 줍니다. 머지는 사람이 하거나 미리 위임합니다.',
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
      sideNew: '신규',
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
            [acc('작업 시작. 여기서부터는 물어보려고 멈추지 않습니다.')],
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
            [dim('crafter가 하는 말은 “다 지었다”까지입니다. “맞게 지었다”는 다른 세션이 말합니다.')],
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
            [dim('판정에는 합격만 있는 것이 아닙니다. 보류에는 까닭이, 정하지 못함에는 열린 질문이 함께 적힙니다.')],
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
            mine: '누르는 것은 사람입니다.',
          },
          lines: [[dim('검수가 합격이어야 PR이 열립니다. 코드 커밋을 하나 더 올리면 검수는 효력을 잃습니다.')]],
        },
      ],
      captionLead: '예시 실행입니다.',
      caption: ' 여기 쓴 기록 이름은 설명을 위한 것이고, 기록을 부르는 이름과 두는 곳은 제품마다 다릅니다.',
      pause: '멈춤',
      play: '재생',
      undo: {
        after: '틀리면 되돌리면 됩니다. 기다리는 쪽이 더 비쌉니다.',
        paragraphs: [
          {
            lead: '나중에 생긴 질문은 쌓아 두지 않고 바로 정합니다.',
            text: ' AI가 코드와 정책을 근거로 정하고, 질문과 고른 답과 그 이유를 적어 둔 뒤 하던 일을 이어 갑니다. 기록은 원할 때 읽으면 되고, 다르게 답하면 그 결정은 뒤집힙니다.',
          },
          {
            lead: '작업은 멈추지 않습니다. 기다리는 것은 한 종류의 행동뿐입니다.',
            text: ' 되돌리기 어려운 결정이라도 미루지 않습니다. 가장 쉽게 되돌릴 수 있는 쪽을 고르고, 머지 전에 눈에 띄게 표시해 둡니다. 배포하기, 공개하기, 외부 서비스에 쓰기, 메시지 보내기, 사람이 머지할 브랜치로 push하기처럼 머신 바깥에 닿는 행동만 사람을 기다립니다. 이런 일은 사람이 직접 하도록 준비만 해 두고, 나머지 작업은 멈추지 않고 PR까지 이어집니다.',
          },
        ],
      },
    },
    why: {
      nav: '왜',
      eyebrow: '왜',
      sub: '단계마다 직접 다시 들여다봐야 한다면 AI에게 맡긴 보람이 없습니다. 답은 더 똑똑한 모델이 아니라, 첫 세션의 이유를 본 적 없는 두 번째 세션입니다.',
      specLink: '명세에서 이유 보기',
      one: {
        title: '세션 하나',
        chip: '셀프 승인',
        boxes: [
          {
            cap: ['맥락 하나', '단계마다 커짐'],
            items: [
              { before: '키를 ', code: 'rl:{apiKey}', after: '로 정함' },
              { before: 'rate-limit.ts를 씀' },
              { before: '선택마다 그 이유를 쥐고 있음' },
              { before: '자기 결과를 다시 읽음…', hot: true },
            ],
            out: '“문제없어 보입니다. 완료.”',
            outTone: 'bad',
          },
        ],
        footLead: '결과를 만든 바로 그 이유로 결과를 채점합니다.',
        foot: ' 한도가 초기화되지 않는데도, 알아챌 자리에 아무도 없습니다.',
      },
      many: {
        title: '서로 독립된 세션',
        chip: '다른 세션이 검증',
        boxes: [
          {
            cap: ['crafter'],
            items: [{ before: '키를 ', code: 'rl:{apiKey}', after: '로 정함' }, { before: 'rate-limit.ts를 씀' }],
            out: '주장을 넘김',
            outTone: 'ok',
          },
          {
            cap: ['proofer'],
            items: [{ before: '설계와 diff를 엶' }, { before: '만든 쪽의 이유는 하나도 모름' }],
            out: 'F1: 한도가 초기화되지 않음',
            outTone: 'warn',
          },
        ],
        footLead: 'proofer에게는 기록과 트리밖에 없습니다.',
        foot: ' 그래서 만든 쪽이 의심하지 않은 초기화 문제를 가장 먼저 찾아냅니다.',
      },
      gap: ['맥락 공유 없음', '기록', '커밋 하나의 트리'],
    },
    yourPart: {
      nav: '사람의 몫',
      eyebrow: '사람의 몫',
      heading: ['AI에게는 더 잘하는 일을, ', '사람은 더 잘 맡기는 법을.'],
      body: {
        intro: '일을 맡긴다고 사람의 몫이 줄지는 않습니다. 그 몫은 두 곳으로 옮겨 갑니다. 하나는 모든 세션이 출발점으로 삼는 것이고, 다른 하나는 릴리스로 나가는 머지입니다. 이 결정은 어떤 세션도 대신 내리지 않습니다.',
        parts: [
          { title: '이슈', text: '무엇을 왜 원하는지, 사람의 맥락을 전혀 모르는 세션이 읽어도 알 수 있게 적습니다.' },
          { title: '처음의 답', text: '질문은 한 번에 모아서 한자리에서 답합니다. 여기서 정해 둔 것은 뒤에 오는 어느 세션도 짐작하지 않아도 됩니다.' },
          {
            title: '원천 문서',
            text: '실행 안의 판단은 모두 정책과 규칙 위에서 내려집니다. 그 문서를 단단하게 써 둘수록 모든 실행이 나아집니다.',
          },
          { title: '머지', text: '기록과 검수가 눈앞에 놓여 있고, 머지할지 말지는 사람이 정합니다. 처음에 정해 둔 통합 브랜치라면 검수가 합격한 PR을 실행이 머지하게 맡길 수 있지만, 릴리스로 나가는 머지는 사람이 직접 누릅니다.' },
        ],
        grows: {
          lead: '이 몫은 배우는 만큼 넓어집니다.',
          text: '더 또렷한 이슈, 세션이 그대로 따를 수 있는 가이드, 실행이 남긴 것을 정확히 읽어 내는 눈. 모두 배워서 얻는 것입니다. 배우기를 멈추지 않으면, 맡긴 일은 더 나아져서 돌아옵니다.',
        },
      },
      specLink: '명세에서 사람의 몫 보기',
    },
    commit: {
      nav: '커밋 하나',
      eyebrow: '커밋 하나',
      heading: ['합격은 그 커밋까지만. ', '코드가 더 올라오면 효력을 잃습니다.'],
      sub: '“지난주엔 통과했는데”는 없습니다. 검수에는 읽은 커밋이 적혀 있고, 지금도 유효한지는 PR을 여는 누구나 확인할 수 있습니다.',
      specLink: '명세에서 상태 보기',
      statesLabel: '검수의 상태',
      branch: 'feat/42-add-rate-limit',
      note: '예시 브랜치',
      commits: [
        {
          sha: roundOne,
          message: 'feat: rate-limit middleware',
          path: 'src/middleware/rate-limit.ts',
          chips: [{ text: '라운드 1' }, { text: '라운드 1' }, { text: '라운드 1' }],
        },
        {
          sha: hash,
          message: 'fix: key the counter by window',
          path: 'src/middleware/rate-limit.ts',
          inspected: true,
          chips: [{ text: '검수함', tone: 'ok' }, { text: '검수함' }, { text: '보류함', tone: 'warn' }],
        },
        {
          sha: closing,
          message: 'chore: close the thread',
          path: '마감 기록만',
          chips: [{ text: '효력을 잃지 않음' }, { text: '효력을 잃지 않음' }, null],
        },
        {
          sha: later,
          message: 'chore: tweak the limit',
          path: 'src/config/limits.ts',
          chips: [null, { text: '코드를 건드림', tone: 'bad' }, null],
        },
      ],
      verdicts: [
        {
          title: `검수 · 합격 @ ${hash}`,
          line: '그 뒤의 커밋은 마감 기록만 건드렸습니다.',
          gate: '머지할 수 있음',
        },
        {
          title: '검수 · 효력을 잃음',
          line: `${later}이 마감 기록 밖의 경로를 건드려서, 작업을 다시 검수해야 합니다.`,
          gate: '검사 실패',
        },
        {
          title: '검수 · 합격 아님',
          line: '검수자가 까닭을 밝혀 보류했습니다. PR은 열리지 않습니다.',
          gate: 'PR 없음',
        },
      ],
    },
    differs: {
      eyebrow: '무엇이 다른가',
      heading: ['최종 판정도 AI가 합니다. ', '단, 코드를 쓴 그 AI는 아닙니다.'],
      sub: '아래 비교한 방법들은 마지막 판단을 사람에게 넘기거나 코드를 쓴 에이전트에게 맡깁니다. IADD에서는 만드는 데 끼지 않은 세션이 판정하고, 릴리스로 나가는 머지는 여전히 사람이 쥡니다.',
      specLink: '명세에서 비교 보기',
    },
    invariants: {
      nav: '불변식',
      eyebrow: '불변식',
      heading: (n) => ['IADD라고 부르려면 ', `이 ${count('ko', n)} 가지는 지켜야 합니다.`],
      sub: '하나라도 빠지면 IADD가 아닙니다. 그 밖의 선택은 모두 제품에 달려 있습니다.',
      specLink: '명세에서 불변식 보기',
      keyChip: '메커니즘이 지킴',
    },
    principles: {
      heading: (n) => ['그 밑에는 ', `원칙 ${count('ko', n)} 가지가 있습니다`],
      specLink: '전문 읽기',
    },
    products: {
      nav: '제품',
      eyebrow: '제품',
      heading: (n) => ['도구가 아니라 방법입니다. ', `지금은 그 위에서 제품 ${count('ko', n)} 가지가 돌아갑니다.`],
      sub: '제품마다 harness와 workflow, 기록을 스스로 고르고, 자기 문서에 적어 둡니다.',
      specLink: '명세에서 제품 보기',
      note: '불변식 말고는 무엇을 가져갈지 제품마다 스스로 정합니다. 명세가 바뀌어도 제품이 그에 맞춰 바뀌어야 하는 것은 아닙니다.',
    },
    faq: {
      nav: '자주 묻는 질문',
      eyebrow: '자주 묻는 질문',
      heading: '궁금할 만한 것들',
      sub: { before: '명세는 문서 하나에 모두 담겨 있습니다. ', between: ' 또는 ', after: '로 읽어 보세요.' },
      items: [
        {
          q: '“독립”이라는 말은 AI가 혼자 움직인다는 뜻인가요?',
          a: '아닙니다. 독립 감사를 떠올리면 됩니다. 판단하는 쪽이 작업한 쪽과 다르다는 뜻입니다. 진행 중인 작업은 언제든 들여다보고 방향을 바꿀 수 있습니다. 그때 한 말은 기록에 남고, 작업은 그 말을 따릅니다.',
        },
        {
          q: '세션마다 다른 모델을 써야 하나요?',
          a: '아닙니다. 세션마다 기록에서 새로 시작하므로, 독립을 만드는 것은 모델이 아니라 나누지 않는 맥락입니다. 한 단계를 다른 모델로 돌리면, 모델이 다르다는 점이 독립에 더해집니다.',
        },
        {
          q: '자리를 비운 사이 AI가 잘못 정하면 어떻게 되나요?',
          a: '질문과 고른 답, 그 이유가 기록에 남습니다. 다르게 답하면 그 결정은 되돌아가고, 작업은 새 답을 따릅니다. 틀린 기본값을 바로잡는 비용이 답을 기다리며 작업을 세워 두는 비용보다 적습니다.',
        },
        {
          q: '마지막 판정을 AI가 내린다면, 사람에게는 무엇이 남나요?',
          a: '릴리스로 나가는 머지가 남습니다. 이 머지는 어떤 세션도 대신하지 않습니다. 나머지는 ',
          yourPart: { text: '사람의 몫', after: '에서 볼 수 있습니다.' },
        },
        {
          q: '검수가 합격이면 버그가 없다는 뜻인가요?',
          a: '아닙니다. 작업에 손대지 않은 세션이 한 커밋에서 모든 기록을 코드와 맞춰 보았는데 어긋나는 데가 없었고, 선언한 검사도 그 커밋에서 통과했다는 뜻입니다. 약속하지 않는 것은 ',
          promises: { text: '명세', after: '에 따로 적혀 있습니다.' },
        },
        {
          q: '검수자가 찾은 것을 직접 고칠 수 있나요?',
          a: '아닙니다. 리뷰하거나 검수하는 쪽은 트리를 그대로 두고 자기 기록만 더합니다. 검수자가 내놓는 것은 판정 하나입니다. 합격이거나, 합격을 막는 까닭이나 아직 답이 없는 질문입니다.',
        },
        {
          q: 'IADD는 설치하는 도구인가요?',
          a: '아닙니다. IADD는 방법입니다. 설치하는 것은 그 위에 만든 제품이고, 제품마다 자기 workflow와 기록을 정합니다. 지금 쓸 수 있는 제품은 위에 있습니다.',
        },
      ],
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
