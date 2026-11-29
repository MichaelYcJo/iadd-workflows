// Reads the specification at build time and hands the pages its parts.
// The two files are imported relative to this module, so a build that
// cannot see `../spec/` fails with the path named rather than rendering
// an empty page.
import type {
  Code,
  Emphasis,
  Heading,
  InlineCode,
  Link,
  List,
  Paragraph,
  PhrasingContent,
  Root,
  RootContent,
  Table,
  TableCell,
} from 'mdast';
import GithubSlugger from 'github-slugger';
import { toString } from 'mdast-util-to-string';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import enSource from '../../../spec/iadd.md?raw';
import koSource from '../../../spec/iadd.ko.md?raw';

export type Lang = 'en' | 'ko';

export const langs: readonly Lang[] = ['en', 'ko'];

const repository = 'https://github.com/MichaelYcJo/iadd-workflows/blob/main/spec/';
const fileOf: Record<Lang, string> = { en: 'iadd.md', ko: 'iadd.ko.md' };

const leadingNumber = /^(\d+(?:\.\d+)*)\.?\s+/;

interface HeadingEntry {
  index: number;
  depth: Heading['depth'];
  title: string;
  number: string | null;
  anchor: string;
}

export interface Found {
  title: string;
  number: string | null;
  anchor: string;
  nodes: RootContent[];
}

export interface Section extends Found {
  href: string;
}

export interface Spec {
  file: string;
  tree: Root;
  headings: HeadingEntry[];
  anchors: Set<string>;
}

export function parseSpec(source: string, file: string): Spec {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(source) as Root;
  const slugger = new GithubSlugger();
  const headings: HeadingEntry[] = [];
  tree.children.forEach((node, index) => {
    if (node.type !== 'heading') return;
    const text = toString(node);
    const match = leadingNumber.exec(text);
    headings.push({
      index,
      depth: node.depth,
      title: match ? text.slice(match[0].length) : text,
      number: match ? match[1] : null,
      anchor: slugger.slug(text),
    });
  });
  // One slugger runs over every heading in order, as GitHub's does, so a
  // repeated heading gets the numbered anchor GitHub gives it.
  const anchors = new Set(headings.map((h) => h.anchor));

  return { file, tree, headings, anchors };
}

export function findSection(spec: Spec, key: string): Found {
  const matches = spec.headings.filter((h) => h.title === key);
  if (matches.length !== 1) {
    throw new Error(
      `${spec.file}: the heading "${key}" matched ${matches.length} headings, and exactly one must match`,
    );
  }
  const [heading] = matches;
  const next = spec.headings.find((h) => h.index > heading.index && h.depth <= heading.depth);
  const end = next ? next.index : spec.tree.children.length;
  return {
    title: heading.title,
    number: heading.number,
    anchor: heading.anchor,
    nodes: spec.tree.children.slice(heading.index + 1, end),
  };
}

const specs: Record<Lang, Spec> = {
  en: parseSpec(enSource, `spec/${fileOf.en}`),
  ko: parseSpec(koSource, `spec/${fileOf.ko}`),
};

// The parsed file of a language, for a reader that takes a `Spec`.
export function specOf(lang: Lang): Spec {
  return specs[lang];
}

// The steps of the first diagram among the nodes: its first line split at
// each `─▶`.
export function stepsOf(nodes: readonly RootContent[], file: string): string[] {
  const diagram = nodes.find((n): n is Code => n.type === 'code');
  if (!diagram) throw new Error(`${file}: the section holds no diagram`);
  const [first] = diagram.value.split('\n');
  const steps = first
    .split('─▶')
    .map((part) => part.trim())
    .filter(Boolean);
  if (steps.length < 2) {
    const count = `${steps.length} step${steps.length === 1 ? '' : 's'}`;
    throw new Error(`${file}: the diagram’s first line yields ${count}, and at least two are needed`);
  }
  return steps;
}

// Stations that each stand for one or more of the diagram's steps, returned
// as given where their steps, joined in order, are the diagram's steps in
// order. Otherwise it throws, naming the file and the first step that
// differs, so a step renamed, added, dropped or moved in the specification
// fails the build until the stations follow it.
export function stationsOf<S extends { steps: readonly string[] }>(
  stations: S[],
  steps: readonly string[],
  file: string,
): S[] {
  stations.forEach((s, k) => {
    if (s.steps.length === 0) throw new Error(`${file}: station ${k + 1} stands for no step of the diagram`);
  });
  const named = stations.flatMap((s) => s.steps);
  const differs = steps.findIndex((step, i) => named[i] !== step);
  const at = differs >= 0 ? differs : named.length > steps.length ? steps.length : -1;
  if (at < 0) return stations;
  const [want, got] = [steps[at], named[at]];
  if (want === undefined) throw new Error(`${file}: the stations name “${got}” after the diagram’s last step`);
  if (got === undefined) throw new Error(`${file}: the diagram’s step ${at + 1} reads “${want}”, and no station names it`);
  throw new Error(`${file}: the diagram’s step ${at + 1} reads “${want}”, and the stations name “${got}” there`);
}

export interface TitleWord {
  // The word's first letter, and the rest of it.
  initial: string;
  rest: string;
  // The space or hyphen that follows the word, empty after the last.
  sep: string;
}

export interface Title {
  // The text before the title's first colon.
  acronym: string;
  // The text after it.
  name: string;
  // The name split at each space and hyphen. Joining each word's three
  // parts gives the name.
  words: TitleWord[];
}

// The file's one depth-1 heading, cut at its first colon. The initials of
// the name's words must spell the text before the colon, so a renamed
// method fails the build until the title's acronym and name agree again.
export function titleOf(spec: Spec): Title {
  const titles = spec.headings.filter((h) => h.depth === 1);
  if (titles.length !== 1) {
    throw new Error(`${spec.file}: the file holds ${titles.length} depth-1 headings, and exactly one is needed`);
  }
  const text = titles[0].title.replace(/\s+/g, ' ').trim();
  const colon = text.indexOf(':');
  if (colon < 0) throw new Error(`${spec.file}: the title “${text}” holds no colon`);
  const acronym = text.slice(0, colon).trim();
  const name = text.slice(colon + 1).trim();
  if (!acronym || !name) {
    throw new Error(`${spec.file}: the title “${text}” is not cut into an acronym and a name at its colon`);
  }
  const words = [...name.matchAll(/([^ -]+)([ -]?)/g)].map(([, word, sep]) => {
    const [initial] = [...word];
    return { initial, rest: word.slice(initial.length), sep };
  });
  const initials = words.map((w) => w.initial).join('');
  if (initials !== acronym) {
    throw new Error(`${spec.file}: the initials “${initials}” of the title’s name do not spell its acronym “${acronym}”`);
  }
  return { acronym, name, words };
}

export interface Line {
  // The words before the first colon of the italic line.
  name: string;
  // The words after it.
  claim: string;
}

// The italic line of the section's first paragraph, cut at its first colon.
export function lineOf(nodes: readonly RootContent[], file: string): Line {
  const paragraph = nodes.find((n): n is Paragraph => n.type === 'paragraph');
  const italic = paragraph?.children.find((n): n is Emphasis => n.type === 'emphasis');
  if (!italic) throw new Error(`${file}: the section’s first paragraph holds no italic line`);
  const text = toString(italic).replace(/\s+/g, ' ').trim();
  const colon = text.indexOf(':');
  if (colon < 0) throw new Error(`${file}: the italic line “${text}” holds no colon`);
  const name = text.slice(0, colon).trim();
  const claim = text.slice(colon + 1).trim();
  if (!name || !claim) throw new Error(`${file}: the italic line “${text}” is not cut into a name and a claim at its colon`);
  return { name, claim };
}

// A line cut where `words` begins, for the two tones the page draws it in.
// The line must hold `words` exactly once, so a reworded line fails the
// build, naming the part and the words, rather than shading other words.
export function tonesOf(text: string, words: string, file: string, part: string): [string, string] {
  const at = text.indexOf(words);
  const times = at < 0 ? 0 : text.split(words).length - 1;
  if (times !== 1) {
    throw new Error(
      `${file}: the part "${part}" splits its line at “${words}”, which the line holds ${times} times, and exactly once is needed`,
    );
  }
  return [text.slice(0, at), text.slice(at)];
}

export interface Product {
  name: string;
  href: string;
  harness: string;
  // The row's third cell, the product's own definition.
  definition: PhrasingContent[];
  // The first path the definition names as inline code, or null.
  path: string | null;
}

// The rows of the first table among the nodes, each a product: its name and
// link from the first cell, its harness from the second, and its own
// definition from the third, with the first path it names. Where the nodes
// hold no table it returns no product, which the part that reads it
// refuses. A row whose first cell holds no link, or whose second cell is
// empty, throws.
export function productsOf(nodes: readonly RootContent[], file: string): Product[] {
  const table = nodes.find((n): n is Table => n.type === 'table');
  if (!table) return [];
  return table.children.slice(1).map((row, i) => {
    const [first, second, third] = row.children;
    const link = first?.children.find((n): n is Link => n.type === 'link');
    if (!link) throw new Error(`${file}: row ${i + 1} of the products table names no link`);
    const harness = second ? toString(second).trim() : '';
    if (!harness) throw new Error(`${file}: row ${i + 1} of the products table names no harness`);
    const definition = third ? third.children : [];
    const code = definition.find((n): n is InlineCode => n.type === 'inlineCode');
    return { name: toString(first).trim(), href: link.url, harness, definition, path: code ? code.value : null };
  });
}

export interface Item {
  n: number;
  lead: PhrasingContent[];
  body: RootContent[];
  // The body up to the end of its first sentence: a full stop followed by a
  // space or by the paragraph's end. The whole opening paragraph where it
  // holds no such full stop, and nothing where the item holds no body.
  first: PhrasingContent[];
}

// A full stop that ends a sentence inside a text node: one followed by
// whitespace, or the last character of the paragraph's last node.
function sentenceEnd(text: string, last: boolean): number {
  const match = /\.(?=\s)/.exec(text);
  if (match) return match.index;
  return last && text.endsWith('.') ? text.length - 1 : -1;
}

// The phrasing of a paragraph up to its first sentence's end. Only text
// nodes are cut, so a full stop inside inline code, a link or an emphasis
// does not end the sentence, and those nodes are kept whole.
function firstSentence(children: readonly PhrasingContent[]): PhrasingContent[] {
  const kept: PhrasingContent[] = [];
  for (const [i, node] of children.entries()) {
    const at = node.type === 'text' ? sentenceEnd(node.value, i === children.length - 1) : -1;
    if (node.type === 'text' && at >= 0) {
      kept.push({ ...node, value: node.value.slice(0, at + 1) });
      return kept;
    }
    kept.push(node);
  }
  return kept;
}

// The items of the first ordered list among the nodes, each split into its
// bold lead, the rest of the item, and the rest's first sentence.
export function itemsOf(nodes: readonly RootContent[], file: string): Item[] {
  const list = nodes.find((n): n is List => n.type === 'list' && n.ordered === true);
  if (!list) throw new Error(`${file}: the section holds no ordered list`);
  const start = list.start ?? 1;
  return list.children.map((item, i) => {
    const n = start + i;
    const [first, ...others] = item.children;
    const strong = first?.type === 'paragraph' ? first.children[0] : undefined;
    if (first?.type !== 'paragraph' || strong?.type !== 'strong') {
      throw new Error(`${file}: item ${n} of the list opens with no bold lead`);
    }
    const after = first.children.slice(1);
    if (after[0]?.type === 'text') after[0] = { ...after[0], value: after[0].value.trimStart() };
    const opening = after.length > 0 ? [{ ...first, children: after }] : [];
    const body: RootContent[] = [...opening, ...others];
    const paragraph = body[0]?.type === 'paragraph' ? body[0] : undefined;
    return { n, lead: strong.children, body, first: paragraph ? firstSentence(paragraph.children) : [] };
  });
}

// The bold lead that opens the section's first paragraph, as plain text.
export function leadOf(nodes: readonly RootContent[], file: string): string {
  const paragraph = nodes.find((n): n is Paragraph => n.type === 'paragraph');
  const strong = paragraph?.children[0];
  if (strong?.type !== 'strong') throw new Error(`${file}: the section’s first paragraph opens with no bold lead`);
  return toString(strong).replace(/\s+/g, ' ').trim();
}

export interface TableOf {
  table: Table;
  // Each header cell's text, and each body row's cells' text.
  header: string[];
  rows: string[][];
}

// The first table among the nodes, with its header and its rows as text.
export function tableOf(nodes: readonly RootContent[], file: string): TableOf {
  const table = nodes.find((n): n is Table => n.type === 'table');
  if (!table) throw new Error(`${file}: the section holds no table`);
  const [header, ...rows] = table.children.map((row) => row.children.map((cell) => plain([cell])));
  return { table, header: header ?? [], rows };
}

export interface Row {
  cells: TableCell[];
  // The anchor of the heading the row's table stands under.
  anchor: string;
}

// The one row, of any table in the file, whose first cell's text is
// `firstCell`. A heading cannot find the names table in Korean, where its
// heading matches another, so the row is found by its own first cell.
export function rowOf(spec: Spec, firstCell: string): Row {
  const found: Row[] = [];
  spec.tree.children.forEach((node, index) => {
    if (node.type !== 'table') return;
    const heading = spec.headings.filter((h) => h.index < index).at(-1);
    for (const row of node.children.slice(1)) {
      if (row.children[0] && plain([row.children[0]]) === firstCell) {
        found.push({ cells: row.children, anchor: heading?.anchor ?? '' });
      }
    }
  });
  if (found.length !== 1) {
    throw new Error(`${spec.file}: the row "${firstCell}" matched ${found.length} rows, and exactly one must match`);
  }
  return found[0];
}

export interface State {
  name: string;
  definition: string;
}

// The three states a cell defines, each opened by its name in italics and a
// colon, in the cell's order. Text before the first name is left out.
export function statesOf(cell: TableCell, file: string): State[] {
  const states: State[] = [];
  let current: { name: string; text: string } | undefined;
  const close = () => {
    if (!current) return;
    const text = current.text.replace(/\s+/g, ' ').trim();
    if (!text.startsWith(':') || !text.slice(1).trim()) {
      throw new Error(`${file}: the state “${current.name}” is not followed by a colon and its definition`);
    }
    states.push({ name: current.name, definition: text.slice(1).trim() });
  };
  for (const node of cell.children) {
    if (node.type === 'emphasis') {
      close();
      current = { name: toString(node).trim(), text: '' };
    } else if (current) {
      current.text += toString(node);
    }
  }
  close();
  if (states.length !== 3) throw new Error(`${file}: the states cell yields ${states.length} states, and three are needed`);
  return states;
}

export function specHref(lang: Lang, anchor?: string): string {
  return `${repository}${fileOf[lang]}${anchor ? `#${anchor}` : ''}`;
}

export function section(lang: Lang, key: string): Section {
  const found = findSection(specs[lang], key);
  return { ...found, href: specHref(lang, found.anchor) };
}

export function anchors(lang: Lang): Set<string> {
  return specs[lang].anchors;
}

// A link the specification writes relative to itself points at the file on
// the repository; every other link is left as written.
function rewrite(lang: Lang, url: string): string {
  if (url.startsWith('#')) return specHref(lang, url.slice(1));
  for (const target of langs) {
    const relative = `./${fileOf[target]}`;
    if (url === relative || url.startsWith(`${relative}#`)) {
      return `${repository}${fileOf[target]}${url.slice(relative.length)}`;
    }
  }
  return url;
}

// Renders nodes the reader returned to HTML. Raw HTML in the specification
// is dropped, because remark-rehype is not given `allowDangerousHtml`. Each
// body cell of a table carries its column's header as `data-label`, so a
// layout that stacks the table's rows can label each cell.
export function render(lang: Lang, nodes: readonly RootContent[]): string {
  const root: Root = { type: 'root', children: structuredClone([...nodes]) };
  visit(root, ['link', 'definition'], (node) => {
    if (node.type === 'link' || node.type === 'definition') node.url = rewrite(lang, node.url);
  });
  visit(root, 'table', (table) => {
    const [header, ...rows] = table.children;
    const labels = header ? header.children.map((cell) => plain([cell])) : [];
    for (const row of rows) {
      row.children.forEach((cell, i) => {
        cell.data = { ...cell.data, hProperties: { ...cell.data?.hProperties, dataLabel: labels[i] ?? '' } };
      });
    }
  });
  const processor = unified().use(remarkRehype).use(rehypeStringify);
  return processor.stringify(processor.runSync(root));
}

// Renders phrasing nodes, such as a bold lead's children, as inline HTML.
// `render` joins root-level nodes with a line break, which reads as a space
// between a word and the punctuation after inline code.
export function inline(lang: Lang, nodes: readonly PhrasingContent[]): string {
  const html = render(lang, [{ type: 'paragraph', children: [...nodes] }]);
  return html.replace(/^<p>/, '').replace(/<\/p>$/, '');
}

// The text of nodes with every mark removed, for a `<title>` or a meta tag.
export function plain(nodes: readonly RootContent[]): string {
  return nodes.map((n) => toString(n)).join(' ').replace(/\s+/g, ' ').trim();
}
