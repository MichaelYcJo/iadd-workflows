// What each part of the page reads from the specification. The heading
// each part reads, the words where a two-tone line's second tone begins,
// the first cell of the row One commit reads, and the diagram's steps each
// station of How it works stands for stand here and nowhere else in the
// site's source. A renamed heading fails the build, naming it, until the
// text here is changed to match. So does a part whose pick keeps nothing,
// naming the part, a line that no longer holds its declared words exactly
// once, a names row whose first cell changed, and a diagram whose steps the
// stations no longer name in order.
import type { Paragraph, Table } from 'mdast';
import {
  findSection,
  itemsOf,
  leadOf,
  lineOf,
  plain,
  productsOf,
  rowOf,
  specHref,
  specOf,
  statesOf,
  stationsOf,
  stepsOf,
  tableOf,
  titleOf,
  tonesOf,
  type Item,
  type Title,
  type Lang,
  type Product,
  type Section,
  type Spec,
  type State,
} from '../lib/spec';

type Text = Record<Lang, string>;

// The heading each part reads, in each language.
export const headings = {
  // The hero's pill, the footer, and the page's title and description.
  line: { en: 'What IADD is', ko: 'IADD란' },
  // The stat row counts its items, and the invariants section reads them.
  invariants: { en: 'The invariants of every workflow', ko: '모든 workflow의 불변식' },
  // The product strip, the products section, the final call to action and
  // the footer.
  products: { en: 'Products', ko: '제품' },
  // How it works: the diagram its stations stand for.
  how: { en: 'The parts, in order', ko: '순서대로 본 부분들' },
  // Why: the bold lead its heading reads.
  why: { en: 'Why', ko: '왜' },
  // Why: the reasons, the items of the section's first sub-section.
  reasons: { en: 'Why independent AI sessions, not one', ko: '왜 하나의 AI가 아니라 독립된 AI들인가' },
  // Your part: the sub-section it restates in own copy and links.
  asks: { en: 'What IADD asks of the person', ko: 'IADD가 사람에게 바라는 것' },
  // How IADD differs: the table and the paragraph before it.
  differs: { en: 'How IADD differs', ko: 'IADD는 무엇이 다른가' },
  // The FAQ: the answer on what a cleared inspection means links it.
  promises: { en: 'What a cleared inspection promises', ko: '합격한 검수가 약속하는 것' },
  // The principles, and principle 1's lead in How it works.
  principles: { en: 'The principles', ko: '원칙' },
} satisfies Record<string, Text>;

// Where the second tone of a two-tone line begins.
export const tones = {
  why: { en: 'has approved its own work.', ko: '자기 작업을 스스로 승인한 것입니다.' },
} satisfies Record<string, Text>;

// The first cell of a row a part reads, found in any table of the file.
export const rows = {
  // One commit: the three states of an inspection, in the names table.
  states: { en: 'cleared, lapsed, not cleared', ko: '합격, 효력을 잃음, 합격 아님' },
} satisfies Record<string, Text>;

// Who works at a station: the person, an independent AI session, or a
// script. The page draws each in its own colour.
export type Kind = 'you' | 'ai' | 'script';

export interface Station {
  kind: Kind;
  // The diagram's steps the station stands for, as the diagram writes them.
  steps: string[];
}

// The stations of How it works, in order. Joined, their steps are the
// diagram's first line, split at each arrow; the build fails where they are
// not (`stationsOf`). Each station's own copy is `ui.ts`'s `how.stations`,
// in the same order.
export const stations: Record<Lang, Station[]> = {
  en: [
    { kind: 'you', steps: ['issue', 'routing'] },
    { kind: 'ai', steps: ['frame'] },
    { kind: 'ai', steps: ['build'] },
    { kind: 'ai', steps: ['review rounds ⇄ fixes'] },
    { kind: 'script', steps: ['checks'] },
    { kind: 'ai', steps: ['inspection'] },
    { kind: 'you', steps: ['pull request, or the branch', 'the person merges, or a party merges where the person delegated it'] },
  ],
  ko: [
    { kind: 'you', steps: ['이슈', '라우팅'] },
    { kind: 'ai', steps: ['설계'] },
    { kind: 'ai', steps: ['구현'] },
    { kind: 'ai', steps: ['리뷰 라운드 ⇄ 수정'] },
    { kind: 'script', steps: ['검사'] },
    { kind: 'ai', steps: ['검수'] },
    { kind: 'you', steps: ['PR 또는 브랜치', '사람이 머지하거나, 사람이 위임한 곳에서는 workflow의 쪽이 머지'] },
  ],
};

function located(spec: Spec, lang: Lang, heading: string): Section {
  const found = findSection(spec, heading);
  return { ...found, href: specHref(lang, found.anchor) };
}

// A part's pick, refused where it keeps nothing.
function kept<T>(spec: Spec, part: string, heading: string, picked: T[]): T[] {
  if (picked.length === 0) {
    throw new Error(`${spec.file}: the part "${part}" keeps no node of the section "${heading}"`);
  }
  return picked;
}

export interface LinePart {
  section: Section;
  // The first paragraph, as the footer shows it and the meta description.
  text: string;
  // The bold lead, without its full stop, as the page's title.
  lead: string;
  // The name before the italic line's colon, as the hero's pill.
  name: string;
}

// The first paragraph of *What IADD is*, the line the hero's pill, the
// footer, and the page's title and description read.
export function linePart(lang: Lang, spec: Spec = specOf(lang)): LinePart {
  const heading = headings.line[lang];
  const section = located(spec, lang, heading);
  const [paragraph] = kept(
    spec,
    'line',
    heading,
    section.nodes.filter((n): n is Paragraph => n.type === 'paragraph').slice(0, 1),
  );
  const { name } = lineOf([paragraph], spec.file);
  const strong = paragraph.children.find((n) => n.type === 'strong');
  const text = plain([paragraph]);
  return {
    section,
    text,
    lead: (strong ? plain([strong]) : text).replace(/\.$/, ''),
    name,
  };
}

// The method's name as the specification's title writes it, for the hero's
// `h1`: the same words in both languages, each with its initial apart.
export function namePart(lang: Lang, spec: Spec = specOf(lang)): Title {
  return titleOf(spec);
}

export interface ListPart {
  section: Section;
  items: Item[];
}

// The items of a section's ordered list, each with its lead and the first
// sentence after it. An item that holds no sentence after its lead fails
// the build, naming the part and the item.
function listPart(lang: Lang, spec: Spec, part: 'invariants' | 'principles'): ListPart {
  const section = located(spec, lang, headings[part][lang]);
  const items = itemsOf(section.nodes, spec.file);
  for (const item of items) {
    if (item.first.length === 0) {
      throw new Error(`${spec.file}: item ${item.n} of the part "${part}" holds no sentence after its lead`);
    }
  }
  return { section, items };
}

// The invariants, each its lead and its first sentence.
export function invariantsPart(lang: Lang, spec: Spec = specOf(lang)): ListPart {
  return listPart(lang, spec, 'invariants');
}

// The principles, each its lead and its first sentence. The first item's
// lead is the quotation of the block on principle 1 under How it works.
export function principlesPart(lang: Lang, spec: Spec = specOf(lang)): ListPart {
  return listPart(lang, spec, 'principles');
}

// The number of the invariants, for the stat row.
export function invariantCount(lang: Lang, spec: Spec = specOf(lang)): number {
  return invariantsPart(lang, spec).items.length;
}

export interface WhyPart {
  section: Section;
  // The bold lead that opens the section, in its two tones.
  heading: [string, string];
  reasons: Item[];
}

// *Why*: its opening lead as the heading, and the items of its first
// sub-section as the reasons.
export function whyPart(lang: Lang, spec: Spec = specOf(lang)): WhyPart {
  const section = located(spec, lang, headings.why[lang]);
  const heading = tonesOf(leadOf(section.nodes, spec.file), tones.why[lang], spec.file, 'why');
  const reasons = itemsOf(findSection(spec, headings.reasons[lang]).nodes, spec.file);
  return { section, heading, reasons };
}

// Your part: the sub-section of *Why* on what IADD asks of the person,
// which the section links. The section's text is own copy, so the part
// reads the heading for the link's anchor alone.
export function asksPart(lang: Lang, spec: Spec = specOf(lang)): { section: Section } {
  return { section: located(spec, lang, headings.asks[lang]) };
}

// The FAQ: the sub-section of the invariants on what a cleared inspection
// promises, which one answer links in place of listing what it leaves out.
export function promisesPart(lang: Lang, spec: Spec = specOf(lang)): { section: Section } {
  return { section: located(spec, lang, headings.promises[lang]) };
}

export interface DiffersPart {
  section: Section;
  table: Table;
  // The paragraphs that stand before the table.
  note: Paragraph[];
}

// *How IADD differs*: its table, and the paragraph before it.
export function differsPart(lang: Lang, spec: Spec = specOf(lang)): DiffersPart {
  const heading = headings.differs[lang];
  const section = located(spec, lang, heading);
  const { table } = tableOf(section.nodes, spec.file);
  const before = section.nodes.slice(0, section.nodes.indexOf(table));
  const note = kept(
    spec,
    'differs',
    heading,
    before.filter((n): n is Paragraph => n.type === 'paragraph'),
  );
  return { section, table, note };
}

export interface StatesPart {
  // The link to the heading the names table stands under.
  href: string;
  states: State[];
}

// One commit: the three states of an inspection, read from the names row
// whose first cell `rows.states` names, in that row's order.
export function statesPart(lang: Lang, spec: Spec = specOf(lang)): StatesPart {
  const row = rowOf(spec, rows.states[lang]);
  const cell = row.cells[1];
  if (!cell) throw new Error(`${spec.file}: the row "${rows.states[lang]}" holds no cell after its first`);
  return { href: specHref(lang, row.anchor), states: statesOf(cell, spec.file) };
}

export interface ProductsPart {
  section: Section;
  products: Product[];
}

// The rows of *Products*' table.
export function productsPart(lang: Lang, spec: Spec = specOf(lang)): ProductsPart {
  const heading = headings.products[lang];
  const section = located(spec, lang, heading);
  return { section, products: kept(spec, 'products', heading, productsOf(section.nodes, spec.file)) };
}

export interface HowPart {
  section: Section;
  stations: Station[];
}

// The diagram under *The parts, in order*, which How it works draws as its
// stations. A section without a diagram throws in `stepsOf`, naming the file.
export function howPart(lang: Lang, spec: Spec = specOf(lang)): HowPart {
  const section = located(spec, lang, headings.how[lang]);
  return { section, stations: stationsOf(stations[lang], stepsOf(section.nodes, spec.file), spec.file) };
}

// The page's `<title>` is the line's bold lead, and its description the
// whole first paragraph, both as plain text.
export function meta(lang: Lang): { title: string; description: string } {
  const { lead, text } = linePart(lang);
  return { title: lead, description: text };
}
