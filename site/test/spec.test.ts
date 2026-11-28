import { describe, expect, it } from 'vitest';
import enSource from '../../spec/iadd.md?raw';
import koSource from '../../spec/iadd.ko.md?raw';
import {
  anchors,
  findSection,
  inline,
  itemsOf,
  parseSpec,
  plain,
  render,
  section,
  specHref,
  stepsOf,
  type Lang,
} from '../src/lib/spec';
import {
  bands,
  concept,
  conceptBand,
  lineBand,
  meta,
  principlesBand,
  principlesIn,
  shown,
  shownIn,
  shownPrinciples,
  type Band,
  type SectionBand,
} from '../src/content/bands';

const sources: Record<Lang, string> = { en: enSource, ko: koSource };
const langs: Lang[] = ['en', 'ko'];
const base = 'https://github.com/MichaelYcJo/iadd-workflows/blob/main/spec/';

// Every heading a band reads, in each language.
function headingsOf(band: Band): Record<Lang, string>[] {
  if (band.kind === 'read') return [];
  if (band.kind === 'concept') return [band.heading, band.parts];
  return [band.heading];
}

function sectionBand(id: string): SectionBand {
  const band = bands.find((b) => b.id === id);
  if (band?.kind !== 'section') throw new Error(`no section band "${id}"`);
  return band;
}

describe('a band finds its section', () => {
  for (const lang of langs) {
    for (const band of bands) {
      for (const heading of headingsOf(band)) {
        it(`${band.id} resolves "${heading[lang]}" exactly once in the ${lang} file`, () => {
          const found = section(lang, heading[lang]);
          expect(found.title).toBe(heading[lang]);
          expect(anchors(lang).has(found.anchor)).toBe(true);
          expect(found.href).toBe(specHref(lang, found.anchor));
        });
      }
    }

    it(`every band shows something in the ${lang} file`, () => {
      for (const band of bands) {
        if (band.kind === 'line' || band.kind === 'section') {
          expect(shown(lang, band).nodes.length, band.id).toBeGreaterThan(0);
          expect(shown(lang, band).section, band.id).toEqual(section(lang, band.heading[lang]));
        } else if (band.kind === 'concept') {
          const c = concept(lang, band);
          expect(c.section, band.id).toEqual(section(lang, band.heading[lang]));
          expect(c.parts, band.id).toEqual(section(lang, band.parts[lang]));
          expect(c.intro.length, band.id).toBeGreaterThan(0);
          expect(c.after.length, band.id).toBeGreaterThan(0);
          expect(c.intro.every((n) => n.type === 'paragraph')).toBe(true);
          expect(c.after.some((n) => n.type === 'code')).toBe(false);
        } else if (band.kind === 'principle' || band.kind === 'principles') {
          expect(shownPrinciples(lang, band).items.length, band.id).toBeGreaterThan(0);
        }
      }
    });
  }

  it('lists every band the page shows, in its order', () => {
    expect(bands.map((b) => b.id)).toEqual([
      'line',
      'workflows',
      'concept',
      'independent',
      'person',
      'first-principle',
      'differs',
      'principles',
      'read',
    ]);
  });

  it('shows the first principle alone in its band, and every principle in the principles band', () => {
    for (const lang of langs) {
      const first = bands.find((b) => b.id === 'first-principle');
      expect(first?.kind).toBe('principle');
      const all = shownPrinciples(lang, principlesBand).items;
      const [only, ...none] = shownPrinciples(lang, first as typeof principlesBand).items;
      expect(none).toEqual([]);
      expect(only).toEqual(all[0]);
      expect(all.map((p) => p.n)).toEqual(all.map((_, i) => i + 1));
    }
  });

  it('takes the concept’s intro after the line and before the sub-heading', () => {
    for (const lang of langs) {
      const c = concept(lang, conceptBand);
      const [line] = shown(lang, lineBand).nodes;
      expect(c.intro).not.toContain(line);
      const sub = section(lang, conceptBand.parts[lang]).nodes;
      expect(c.intro.filter((n) => sub.includes(n))).toEqual([]);
    }
  });

  it('shows the table of the workflows band and nothing else of its section', () => {
    const workflows = bands.find((b) => b.id === 'workflows');
    expect(workflows?.kind).toBe('section');
    for (const lang of langs) {
      const { nodes } = shown(lang, workflows as Parameters<typeof shown>[1]);
      expect(nodes.map((n) => n.type)).toEqual(['table']);
    }
  });

  it('still resolves a heading whose number moved', () => {
    // The heading is read as the specification holds it, so the fixture
    // names no number the specification may move.
    const heading = sectionBand('workflows').heading.en;
    const held = findSection(parseSpec(enSource, 'spec/iadd.md'), heading);
    expect(held.number).toMatch(/^\d+$/);
    const number = String(Number(held.number) + 1);
    const moved = enSource.replace(new RegExp(`^(#+ )${held.number}(\\.? ${heading})$`, 'm'), `$1${number}$2`);
    expect(moved).not.toBe(enSource);
    const found = findSection(parseSpec(moved, 'spec/iadd.md'), heading);
    expect(found.number).toBe(number);
    expect(found.anchor).toBe(`${number}-${heading.toLowerCase()}`);
  });

  it('throws where a band’s pick keeps no node, naming the file, the heading and the band', () => {
    const workflows = sectionBand('workflows');
    const noTable = enSource
      .split('\n')
      .filter((l) => !l.startsWith('|'))
      .join('\n');
    expect(() => shownIn(parseSpec(noTable, 'spec/iadd.md'), 'en', workflows)).toThrow(
      `spec/iadd.md: the band "workflows" keeps no node of the section "${workflows.heading.en}"`,
    );
    const independent = sectionBand('independent');
    const empty = parseSpec(`# T\n\n## ${independent.heading.ko}\n\n## 다음\n`, 'spec/iadd.ko.md');
    expect(() => shownIn(empty, 'ko', independent)).toThrow(
      `spec/iadd.ko.md: the band "independent" keeps no node of the section "${independent.heading.ko}"`,
    );
    const noParagraph = parseSpec(`# T\n\n## ${lineBand.heading.en}\n\n- a\n`, 'spec/iadd.md');
    expect(() => shownIn(noParagraph, 'en', lineBand)).toThrow(
      `spec/iadd.md: the band "line" keeps no node of the section "${lineBand.heading.en}"`,
    );
    const { heading, parts } = conceptBand;
    const diagram = `\`\`\`\na ${String.fromCodePoint(0x2500, 0x25b6)} b\n\`\`\``;
    const lineOnly = parseSpec(`# T\n\n## 1. ${heading.en}\n\n**Line.**\n\n### ${parts.en}\n\n${diagram}\n\nAfter.\n`, 'spec/iadd.md');
    expect(() => concept('en', conceptBand, lineOnly)).toThrow(
      `spec/iadd.md: the band "concept" keeps no node of the section "${heading.en}"`,
    );
    const nothingAfter = parseSpec(`# T\n\n## 1. ${heading.ko}\n\n**Line.**\n\nIntro.\n\n### ${parts.ko}\n\n${diagram}\n`, 'spec/iadd.ko.md');
    expect(() => concept('ko', conceptBand, nothingAfter)).toThrow(
      `spec/iadd.ko.md: the band "concept" keeps no node of the section "${parts.ko}"`,
    );
  });

  it('takes the nodes up to the next heading of the same or a higher level', () => {
    const spec = parseSpec(enSource, 'spec/iadd.md');
    const whole = findSection(spec, 'What IADD is').nodes;
    expect(whole.some((n) => n.type === 'heading' && n.depth === 3)).toBe(true);
    expect(whole.some((n) => n.type === 'heading' && n.depth <= 2)).toBe(false);
    const sub = findSection(spec, 'The parts, in order').nodes;
    expect(sub.some((n) => n.type === 'heading')).toBe(false);
    expect(sub[0].type).toBe('code');
  });

  it('gives a sub-heading no number', () => {
    const found = findSection(parseSpec(enSource, 'spec/iadd.md'), 'The parts, in order');
    expect(found.number).toBeNull();
  });

  it('throws on a renamed heading, naming the file and the heading', () => {
    const renamed = enSource.replace('## 1. What IADD is', '## 1. What IADD means');
    expect(renamed).not.toBe(enSource);
    const spec = parseSpec(renamed, 'spec/iadd.md');
    expect(() => findSection(spec, 'What IADD is')).toThrow(
      'spec/iadd.md: the heading "What IADD is" matched 0 headings, and exactly one must match',
    );
  });

  it('throws on a heading that matches twice, naming the count', () => {
    // `## 7. 이름` and `### 이름` both read `이름` once the number is removed.
    const spec = parseSpec(koSource, 'spec/iadd.ko.md');
    expect(() => findSection(spec, '이름')).toThrow(
      'spec/iadd.ko.md: the heading "이름" matched 2 headings, and exactly one must match',
    );
  });
});

describe('the anchors are the specification’s own', () => {
  for (const lang of langs) {
    it(`every in-file link of the ${lang} file names an anchor the reader computes`, () => {
      const targets = [...sources[lang].matchAll(/\]\(#([^)\s]+)\)/g)].map((m) => m[1]);
      expect(targets.length).toBeGreaterThan(0);
      const known = anchors(lang);
      expect(targets.filter((t) => !known.has(t))).toEqual([]);
    });
  }

  it('numbers a repeated heading’s anchor by its order in the file, as GitHub does', () => {
    const spec = parseSpec('# T\n\n## Notes\n\n### Notes\n\n## Other\n', 'spec/iadd.md');
    expect([...spec.anchors]).toEqual(['t', 'notes', 'notes-1', 'other']);
  });

  it('builds the href to the file of the page’s language', () => {
    expect(specHref('en')).toBe(`${base}iadd.md`);
    expect(specHref('ko', '1-iadd란')).toBe(`${base}iadd.ko.md#1-iadd란`);
  });
});

describe('render', () => {
  const sample = '# T\n\nSee [a](#x), [b](./iadd.ko.md#y), [c](./iadd.md) and [d](https://example.org/).\n';

  it('rewrites each specification-relative link to the file on the repository', () => {
    const spec = parseSpec(sample, 'spec/iadd.md');
    const html = render('en', spec.tree.children.slice(1));
    expect(html).toContain(`href="${base}iadd.md#x"`);
    expect(html).toContain(`href="${base}iadd.ko.md#y"`);
    expect(html).toContain(`href="${base}iadd.md"`);
    expect(html).toContain('href="https://example.org/"');
  });

  it('rewrites an in-file link to the file of the language it was read in', () => {
    const spec = parseSpec(sample, 'spec/iadd.ko.md');
    expect(render('ko', spec.tree.children.slice(1))).toContain(`href="${base}iadd.ko.md#x"`);
  });

  it('drops raw HTML', () => {
    const spec = parseSpec('# T\n\nA <b>bold</b> word.\n\n<script>alert(1)</script>\n', 'spec/iadd.md');
    const html = render('en', spec.tree.children.slice(1));
    expect(html).not.toContain('<b>');
    expect(html).not.toContain('<script>');
    expect(html).toContain('bold');
  });

  it('renders the nodes of the real file', () => {
    const found = section('en', 'What IADD is');
    expect(render('en', found.nodes)).toContain('<strong>');
  });

  it('labels each body cell of a table with its column header', () => {
    const spec = parseSpec('# T\n\n| | A `x` | B |\n|---|---|---|\n| r | 1 | 2 |\n| s | 3 | 4 |\n', 'spec/iadd.md');
    const html = render('en', spec.tree.children.slice(1));
    expect(html.match(/<td data-label="">/g)).toHaveLength(2);
    expect(html.match(/<td data-label="A x">/g)).toHaveLength(2);
    expect(html.match(/<td data-label="B">/g)).toHaveLength(2);
    expect(html).not.toMatch(/<th[^>]*data-label/);
  });

  it('labels every body cell of the tables the page shows', () => {
    for (const lang of langs) {
      for (const band of bands) {
        if (band.kind !== 'section') continue;
        const cells = render(lang, shown(lang, band).nodes).match(/<td[\s>][^>]*>/g) ?? [];
        expect(cells.filter((c) => !c.includes('data-label='))).toEqual([]);
      }
    }
  });
});

describe('the chain scene’s steps', () => {
  // The marker stands at column 5, under `b c`.
  const diagram = '# T\n\n## P\n\n```\na ─▶ b c ─▶ d\n     ▲\n     └─ the caption here\n```\n\nAfter.\n';

  it('splits the diagram’s first line at each arrow, and takes the └─ line as its caption', () => {
    const spec = parseSpec(diagram, 'spec/iadd.md');
    expect(stepsOf(findSection(spec, 'P').nodes, spec.file)).toEqual({
      steps: ['a', 'b c', 'd'],
      caption: 'the caption here',
      at: 1,
    });
  });

  it('ties the caption to the step its marker stands under, a Hangul syllable taking two columns', () => {
    // `가나 ` spans columns 0 to 5, and ` 다 ` spans 7 to 11, so column 8 is under `다`.
    const spec = parseSpec('# T\n\n## P\n\n```\n가나 ─▶ 다 ─▶ 라\n        ▲\n        └─ 여기\n```\n', 'spec/iadd.ko.md');
    expect(stepsOf(findSection(spec, 'P').nodes, spec.file)).toEqual({ steps: ['가나', '다', '라'], caption: '여기', at: 1 });
    // Each arrow takes two columns, so column 12 is under `d`, after two arrows.
    const last = parseSpec(diagram.replace('     ▲', '            ▲'), 'spec/iadd.md');
    expect(stepsOf(findSection(last, 'P').nodes, last.file).at).toBe(2);
  });

  it('throws where the caption’s marker stands under no step, naming the file', () => {
    const underArrow = parseSpec(diagram.replace('     ▲', '  ▲'), 'spec/iadd.md');
    expect(() => stepsOf(findSection(underArrow, 'P').nodes, underArrow.file)).toThrow(
      'spec/iadd.md: the diagram’s caption marker stands under no step',
    );
    const noMarker = parseSpec(diagram.replace('     ▲\n', ''), 'spec/iadd.md');
    expect(() => stepsOf(findSection(noMarker, 'P').nodes, noMarker.file)).toThrow(
      'spec/iadd.md: the diagram’s caption marker stands under no step',
    );
  });

  it('has no caption where no └─ line stands', () => {
    const spec = parseSpec(diagram.replace('     └─ the caption here\n', ''), 'spec/iadd.md');
    expect(stepsOf(findSection(spec, 'P').nodes, spec.file)).toEqual({ steps: ['a', 'b c', 'd'] });
  });

  it('throws where the first line yields fewer than two steps, naming the file and the count', () => {
    const spec = parseSpec(diagram.replace('a ─▶ b c ─▶ d', 'a alone'), 'spec/iadd.md');
    expect(() => stepsOf(findSection(spec, 'P').nodes, spec.file)).toThrow(
      'spec/iadd.md: the diagram’s first line yields 1 step, and at least two are needed',
    );
  });

  it('throws where the section holds no diagram', () => {
    const spec = parseSpec('# T\n\n## P\n\nNo diagram.\n', 'spec/iadd.md');
    expect(() => stepsOf(findSection(spec, 'P').nodes, spec.file)).toThrow('spec/iadd.md: the section holds no diagram');
  });

  it('parses the same number of steps from both files, each with a caption', () => {
    const [en, ko] = langs.map((lang) => concept(lang, conceptBand).steps);
    expect(en.steps.length).toBeGreaterThan(1);
    expect(ko.steps.length).toBe(en.steps.length);
    for (const parsed of [en, ko]) {
      expect(parsed.caption).toBeTruthy();
      expect(parsed.steps.filter((s) => /[─▶▲└]/.test(s) || s !== s.trim() || s === '')).toEqual([]);
    }
    expect(en.steps[0]).toBe('issue');
    expect(ko.steps[0]).toBe('이슈');
    // The specification's marker stands under the routing step in both files.
    expect(en.at === undefined ? undefined : en.steps[en.at]).toBe('routing');
    expect(ko.at === undefined ? undefined : ko.steps[ko.at]).toBe('라우팅');
  });
});

describe('the principles', () => {
  const list = '# T\n\n## P\n\n1. **Lead one.** Body one.\n2. **Lead `two`.** Body [x](#a).\n\n   More of two.\n';

  it('splits each item of the ordered list into its bold lead and the rest', () => {
    const spec = parseSpec(list, 'spec/iadd.md');
    const items = itemsOf(findSection(spec, 'P').nodes, spec.file);
    expect(items.map((i) => i.n)).toEqual([1, 2]);
    expect(inline('en', items[0].lead)).toBe('Lead one.');
    expect(render('en', items[0].body)).toBe('<p>Body one.</p>');
    expect(inline('en', items[1].lead)).toBe('Lead <code>two</code>.');
    expect(render('en', items[1].body)).toBe(`<p>Body <a href="${base}iadd.md#a">x</a>.</p>\n<p>More of two.</p>`);
  });

  it('renders a band’s principle lead inline, with no break before the punctuation after code', () => {
    const band = { ...principlesBand, heading: { en: 'P', ko: 'P' } };
    const [, second] = principlesIn(parseSpec(list, 'spec/iadd.md'), 'en', band);
    expect(second.leadHtml).toBe('Lead <code>two</code>.');
  });

  it('numbers the items from the list’s own start', () => {
    const spec = parseSpec(list.replace('1. **Lead one.**', '3. **Lead one.**').replace('2. **Lead', '4. **Lead'), 'spec/iadd.md');
    expect(itemsOf(findSection(spec, 'P').nodes, spec.file).map((i) => i.n)).toEqual([3, 4]);
  });

  it('throws where an item opens with no bold lead, naming the file and the item', () => {
    const spec = parseSpec(list.replace('**Lead `two`.**', 'Lead two.'), 'spec/iadd.md');
    expect(() => itemsOf(findSection(spec, 'P').nodes, spec.file)).toThrow(
      'spec/iadd.md: item 2 of the list opens with no bold lead',
    );
  });

  it('throws where the section holds no ordered list', () => {
    const spec = parseSpec('# T\n\n## P\n\n- a\n- b\n', 'spec/iadd.md');
    expect(() => itemsOf(findSection(spec, 'P').nodes, spec.file)).toThrow('spec/iadd.md: the section holds no ordered list');
  });

  it('reads every principle of both files, each with a lead and a body', () => {
    const [en, ko] = langs.map((lang) => shownPrinciples(lang, principlesBand).items);
    expect(en.length).toBeGreaterThan(1);
    expect(ko.length).toBe(en.length);
    for (const p of [...en, ...ko]) {
      expect(p.leadHtml.length).toBeGreaterThan(0);
      expect(p.leadHtml).not.toContain('<strong>');
      expect(p.bodyHtml).toMatch(/^<p>\S/);
    }
  });

  it('shows the changed text where principle 1 is rewritten', () => {
    const spec = parseSpec(enSource, 'spec/iadd.md');
    const [first] = itemsOf(findSection(spec, principlesBand.heading.en).nodes, spec.file);
    const lead = `**${plain(first.lead)}**`;
    const changed = enSource.replace(lead, '**A rewritten lead here.** And a rewritten body follows it.');
    expect(changed).not.toBe(enSource);
    const [shownFirst] = principlesIn(parseSpec(changed, 'spec/iadd.md'), 'en', principlesBand);
    expect(shownFirst.leadHtml).toBe('A rewritten lead here.');
    expect(shownFirst.bodyHtml.startsWith('<p>And a rewritten body follows it.')).toBe(true);
  });
});

describe('meta', () => {
  it('takes the title and the description from the first paragraph of the line band', () => {
    for (const lang of langs) {
      const { title, description } = meta(lang);
      expect(title.length).toBeGreaterThan(0);
      expect(description.startsWith(title)).toBe(true);
      expect(description.length).toBeGreaterThan(title.length);
      expect(description).not.toMatch(/[*_<>]/);
    }
  });
});
