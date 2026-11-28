// Reads the specification at build time and hands the pages its parts.
// The two files are imported relative to this module, so a build that
// cannot see `../spec/` fails with the path named rather than rendering
// an empty page.
import type { Code, Heading, List, PhrasingContent, Root, RootContent } from 'mdast';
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

export interface Steps {
  steps: string[];
  caption?: string;
  // The index of the step the caption's marker `▲` stands under, where a
  // caption stands.
  at?: number;
}

// The steps of the first diagram among the nodes: its first line split at
// each `─▶`, the text after `└─` on a later line as the caption, and the
// step the caption's marker `▲` stands under. The diagram is laid out for a
// monospace font, so the marker's place is counted in display columns, where
// a Hangul or Han character takes two.
export function stepsOf(nodes: readonly RootContent[], file: string): Steps {
  const diagram = nodes.find((n): n is Code => n.type === 'code');
  if (!diagram) throw new Error(`${file}: the section holds no diagram`);
  const columns = (text: string) =>
    [...text].reduce((n, ch) => n + (/[\p{Script=Hangul}\p{Script=Han}]/u.test(ch) ? 2 : 1), 0);
  const [first, ...rest] = diagram.value.split('\n');
  const spans: { step: string; from: number; to: number }[] = [];
  let column = 0;
  for (const part of first.split('─▶')) {
    const width = columns(part);
    if (part.trim()) spans.push({ step: part.trim(), from: column, to: column + width });
    column += width + columns('─▶');
  }
  const steps = spans.map((s) => s.step);
  if (steps.length < 2) {
    const count = `${steps.length} step${steps.length === 1 ? '' : 's'}`;
    throw new Error(`${file}: the diagram’s first line yields ${count}, and at least two are needed`);
  }
  const below = rest.find((line) => line.includes('└─'));
  const caption = below?.slice(below.indexOf('└─') + 2).trim();
  if (!caption) return { steps };
  const marker = rest.find((line) => line.includes('▲'));
  const markerAt = marker === undefined ? -1 : columns(marker.slice(0, marker.indexOf('▲')));
  const at = spans.findIndex((s) => markerAt >= s.from && markerAt < s.to);
  if (at < 0) throw new Error(`${file}: the diagram’s caption marker stands under no step`);
  return { steps, caption, at };
}

export interface Item {
  n: number;
  lead: PhrasingContent[];
  body: RootContent[];
}

// The items of the first ordered list among the nodes, each split into its
// bold lead and the rest of the item.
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
    return { n, lead: strong.children, body: [...opening, ...others] };
  });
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
// body cell of a table carries its column's header as `data-label`, which
// `site.css` shows where a narrow screen stacks the table's rows.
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
