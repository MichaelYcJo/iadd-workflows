// What each part of the page reads from the specification. The heading
// each part reads, and the words where a two-tone line's second tone
// begins, stand here and nowhere else in the site's source. A renamed
// heading fails the build, naming it, until the text here is changed to
// match. So does a part whose pick keeps nothing, naming the part, and a
// line that no longer holds its declared words exactly once.
import type { Paragraph } from 'mdast';
import {
  findSection,
  itemsOf,
  lineOf,
  plain,
  productsOf,
  specHref,
  specOf,
  tonesOf,
  type Lang,
  type Product,
  type Section,
  type Spec,
} from '../lib/spec';

type Text = Record<Lang, string>;

// The heading each part reads, in each language.
export const headings = {
  // The hero, the final call to action, the footer and the page's title.
  line: { en: 'What IADD is', ko: 'IADD란' },
  // The stat row counts its items.
  invariants: { en: 'The invariants of every workflow', ko: '모든 workflow의 불변식' },
  // The product strip, the final call to action and the footer.
  products: { en: 'Products', ko: '제품' },
} satisfies Record<string, Text>;

// Where the second tone of a two-tone line begins.
export const tones = {
  line: { en: 'its own work.', ko: '자기 작업을 스스로 승인하지 않는다.' },
} satisfies Record<string, Text>;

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
  // The claim after it, as the headline, in its two tones.
  claim: [string, string];
}

// The first paragraph of *What IADD is*, the line the hero, the final call to
// action, the footer and the page's title read.
export function linePart(lang: Lang, spec: Spec = specOf(lang)): LinePart {
  const heading = headings.line[lang];
  const section = located(spec, lang, heading);
  const [paragraph] = kept(
    spec,
    'line',
    heading,
    section.nodes.filter((n): n is Paragraph => n.type === 'paragraph').slice(0, 1),
  );
  const { name, claim } = lineOf([paragraph], spec.file);
  const strong = paragraph.children.find((n) => n.type === 'strong');
  const text = plain([paragraph]);
  return {
    section,
    text,
    lead: (strong ? plain([strong]) : text).replace(/\.$/, ''),
    name,
    claim: tonesOf(claim, tones.line[lang], spec.file, 'line'),
  };
}

// The number of the invariants, for the stat row.
export function invariantCount(lang: Lang, spec: Spec = specOf(lang)): number {
  const heading = headings.invariants[lang];
  return itemsOf(located(spec, lang, heading).nodes, spec.file).length;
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

// The page's `<title>` is the line's bold lead, and its description the
// whole first paragraph, both as plain text.
export function meta(lang: Lang): { title: string; description: string } {
  const { lead, text } = linePart(lang);
  return { title: lead, description: text };
}
