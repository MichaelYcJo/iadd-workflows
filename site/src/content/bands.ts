// The page's bands, in order. Each band that reads the specification names
// the heading it reads in each language; those heading texts stand here and
// nowhere else in the site's source. A renamed heading fails the build,
// naming the heading, until the text here is changed to match.
import type { Paragraph, RootContent } from 'mdast';
import { plain, section, type Lang, type Section } from '../lib/spec';

export interface SpecBand {
  id: string;
  kind: 'spec';
  heading: Record<Lang, string>;
  // Picks the nodes the band shows out of its section's nodes.
  take: (nodes: RootContent[]) => RootContent[];
}

// The links to the specification's two files. It reads no section.
export interface ReadBand {
  id: 'read';
  kind: 'read';
}

export type Band = SpecBand | ReadBand;

function firstParagraph(nodes: RootContent[]): Paragraph[] {
  const paragraph = nodes.find((n): n is Paragraph => n.type === 'paragraph');
  if (!paragraph) throw new Error('the section holds no paragraph');
  return [paragraph];
}

export const lineBand: SpecBand = {
  id: 'line',
  kind: 'spec',
  heading: { en: 'What IADD is', ko: 'IADD란' },
  take: firstParagraph,
};

export const bands: Band[] = [lineBand, { id: 'read', kind: 'read' }];

export interface ShownBand {
  section: Section;
  nodes: RootContent[];
}

export function shown(lang: Lang, band: SpecBand): ShownBand {
  const found = section(lang, band.heading[lang]);
  return { section: found, nodes: band.take(found.nodes) };
}

// The page's `<title>` is the line's bold lead, and its description the
// whole line, both as plain text.
export function meta(lang: Lang): { title: string; description: string } {
  const [line] = firstParagraph(section(lang, lineBand.heading[lang]).nodes);
  const lead = line.children.find((n) => n.type === 'strong');
  const description = plain([line]);
  const title = (lead ? plain([lead]) : description).replace(/\.$/, '');
  return { title, description };
}
