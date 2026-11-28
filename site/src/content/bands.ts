// The page's bands, in order. Each band that reads the specification names
// the heading it reads in each language; those heading texts stand here and
// nowhere else in the site's source. A renamed heading fails the build,
// naming the heading, until the text here is changed to match. A band whose
// pick keeps no node of its section fails it too, naming the band.
import type { Paragraph, RootContent } from 'mdast';
import {
  findSection,
  inline,
  itemsOf,
  plain,
  render,
  section,
  specHref,
  specOf,
  stepsOf,
  type Lang,
  type Section,
  type Spec,
  type Steps,
} from '../lib/spec';

type Heading = Record<Lang, string>;

// A band that shows nodes of one section: the line, drawn as the page's
// heading, or a section under its own heading.
export interface SectionBand {
  id: string;
  kind: 'line' | 'section';
  heading: Heading;
  // Picks the nodes the band shows out of its section's nodes.
  take: (nodes: RootContent[]) => RootContent[];
}

// The rest of the line's section, around the chain scene. `parts` is the
// sub-heading whose diagram the scene draws.
export interface ConceptBand {
  id: 'concept';
  kind: 'concept';
  heading: Heading;
  parts: Heading;
}

// A band that shows items of the ordered list under its heading: one item
// under the item's own lead, or every item under the section's heading.
export interface PrinciplesBand {
  id: string;
  kind: 'principle' | 'principles';
  heading: Heading;
  take: <T>(items: T[]) => T[];
}

// The links to the specification's two files. It reads no section.
export interface ReadBand {
  id: 'read';
  kind: 'read';
}

export type Band = SectionBand | ConceptBand | PrinciplesBand | ReadBand;

// The section's first paragraph, or nothing where it holds none, which
// `shownIn` refuses for the line band.
function firstParagraph(nodes: RootContent[]): Paragraph[] {
  const paragraph = nodes.find((n): n is Paragraph => n.type === 'paragraph');
  return paragraph ? [paragraph] : [];
}

// The nodes before the section's first sub-heading.
function beforeSubheading(nodes: RootContent[]): RootContent[] {
  const sub = nodes.findIndex((n) => n.type === 'heading');
  return sub < 0 ? nodes : nodes.slice(0, sub);
}

const whole = (nodes: RootContent[]) => nodes;

const principlesHeading: Heading = { en: 'The principles', ko: '원칙' };

export const lineBand: SectionBand = {
  id: 'line',
  kind: 'line',
  heading: { en: 'What IADD is', ko: 'IADD란' },
  take: firstParagraph,
};

export const conceptBand: ConceptBand = {
  id: 'concept',
  kind: 'concept',
  heading: lineBand.heading,
  parts: { en: 'The parts, in order', ko: '순서대로 본 부분들' },
};

export const principlesBand: PrinciplesBand = {
  id: 'principles',
  kind: 'principles',
  heading: principlesHeading,
  take: (items) => items,
};

export const bands: Band[] = [
  lineBand,
  {
    id: 'workflows',
    kind: 'section',
    heading: { en: 'Products', ko: '제품' },
    take: (nodes) => nodes.filter((n) => n.type === 'table').slice(0, 1),
  },
  conceptBand,
  {
    id: 'independent',
    kind: 'section',
    heading: { en: 'Why independent AIs, not one', ko: '왜 하나의 AI가 아니라 독립된 AI들인가' },
    take: whole,
  },
  {
    id: 'person',
    kind: 'section',
    heading: { en: 'What IADD asks of the person', ko: 'IADD가 사람에게 바라는 것' },
    take: whole,
  },
  { id: 'first-principle', kind: 'principle', heading: principlesHeading, take: (items) => items.slice(0, 1) },
  {
    id: 'differs',
    kind: 'section',
    heading: { en: 'How IADD differs', ko: 'IADD는 무엇이 다른가' },
    take: whole,
  },
  principlesBand,
  { id: 'read', kind: 'read' },
];

export interface ShownBand {
  section: Section;
  nodes: RootContent[];
}

// The nodes a band shows, read from `spec`. A band whose pick keeps no node
// fails the build, naming the band, so a part of the page cannot go empty
// while the build passes.
export function shownIn(spec: Spec, lang: Lang, band: SectionBand): ShownBand {
  const heading = band.heading[lang];
  const found = findSection(spec, heading);
  const nodes = band.take(found.nodes);
  if (nodes.length === 0) {
    throw new Error(`${spec.file}: the band "${band.id}" keeps no node of the section "${heading}"`);
  }
  return { section: { ...found, href: specHref(lang, found.anchor) }, nodes };
}

export function shown(lang: Lang, band: SectionBand): ShownBand {
  return shownIn(specOf(lang), lang, band);
}

export interface ShownConcept {
  section: Section;
  // The paragraphs after the line, before the first sub-heading.
  intro: RootContent[];
  parts: Section;
  steps: Steps;
  // What follows the diagram under the sub-heading.
  after: RootContent[];
}

// The concept band, read from `spec`, the language's own file unless a case
// hands an altered copy. Each of its two picks, the paragraphs after the line
// and what follows the diagram, fails the build where it keeps no node,
// naming the band and the heading it reads, as `shownIn` fails.
export function concept(lang: Lang, band: ConceptBand, spec: Spec = specOf(lang)): ShownConcept {
  const keeps = (nodes: RootContent[], heading: string): RootContent[] => {
    if (nodes.length === 0) {
      throw new Error(`${spec.file}: the band "${band.id}" keeps no node of the section "${heading}"`);
    }
    return nodes;
  };
  const found = findSection(spec, band.heading[lang]);
  const [line] = firstParagraph(found.nodes);
  const intro = keeps(
    beforeSubheading(found.nodes).filter((n) => n.type === 'paragraph' && n !== line),
    band.heading[lang],
  );
  const parts = findSection(spec, band.parts[lang]);
  const steps = stepsOf(parts.nodes, spec.file);
  const diagram = parts.nodes.findIndex((n) => n.type === 'code');
  return {
    section: { ...found, href: specHref(lang, found.anchor) },
    intro,
    parts: { ...parts, href: specHref(lang, parts.anchor) },
    steps,
    after: keeps(parts.nodes.slice(diagram + 1), band.parts[lang]),
  };
}

export interface Principle {
  n: number;
  leadHtml: string;
  bodyHtml: string;
}

// The principles a band shows, read from `spec` and rendered for `lang`.
export function principlesIn(spec: Spec, lang: Lang, band: PrinciplesBand): Principle[] {
  const items = itemsOf(findSection(spec, band.heading[lang]).nodes, spec.file);
  return band.take(items).map((item) => ({
    n: item.n,
    leadHtml: inline(lang, item.lead),
    bodyHtml: render(lang, item.body),
  }));
}

export function shownPrinciples(lang: Lang, band: PrinciplesBand): { section: Section; items: Principle[] } {
  return { section: section(lang, band.heading[lang]), items: principlesIn(specOf(lang), lang, band) };
}

// The page's `<title>` is the line's bold lead, and its description the
// whole line, both as plain text.
export function meta(lang: Lang): { title: string; description: string } {
  const [line] = shown(lang, lineBand).nodes as Paragraph[];
  const lead = line.children.find((n) => n.type === 'strong');
  const description = plain([line]);
  const title = (lead ? plain([lead]) : description).replace(/\.$/, '');
  return { title, description };
}
