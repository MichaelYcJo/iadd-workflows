import { describe, expect, it } from 'vitest';
import enSource from '../../spec/iadd.md?raw';
import koSource from '../../spec/iadd.ko.md?raw';
import {
  anchors,
  findSection,
  inline,
  itemsOf,
  leadOf,
  lineOf,
  parseSpec,
  plain,
  productsOf,
  render,
  rowOf,
  section,
  specHref,
  specOf,
  statesOf,
  stationsOf,
  stepsOf,
  tableOf,
  titleOf,
  tonesOf,
  type Lang,
} from '../src/lib/spec';
import {
  asksPart,
  differsPart,
  headings,
  howPart,
  invariantCount,
  invariantsPart,
  linePart,
  meta,
  namePart,
  principlesPart,
  productsPart,
  promisesPart,
  rows,
  stations,
  statesPart,
  tones,
  whyPart,
} from '../src/content/page';
import { count, listSeparator, ui } from '../src/i18n/ui';

const sources: Record<Lang, string> = { en: enSource, ko: koSource };
const files: Record<Lang, string> = { en: 'spec/iadd.md', ko: 'spec/iadd.ko.md' };
const langs: Lang[] = ['en', 'ko'];
const base = 'https://github.com/MichaelYcJo/iadd-workflows/blob/main/spec/';

// The source with the heading line that reads `heading` rewritten by `change`.
function withHeading(source: string, heading: string, change: (line: string) => string): string {
  const pattern = new RegExp(`^#+ (?:\\d+(?:\\.\\d+)*\\.? )?${heading.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'm');
  const changed = source.replace(pattern, change);
  expect(changed).not.toBe(source);
  return changed;
}

describe('a part finds its section', () => {
  for (const lang of langs) {
    for (const [part, heading] of Object.entries(headings)) {
      it(`${part} resolves "${heading[lang]}" exactly once in the ${lang} file`, () => {
        const found = section(lang, heading[lang]);
        expect(found.title).toBe(heading[lang]);
        expect(anchors(lang).has(found.anchor)).toBe(true);
        expect(found.href).toBe(specHref(lang, found.anchor));
      });
    }
  }

  it('still resolves a heading whose number moved', () => {
    // The heading is read as the specification holds it, so the fixture
    // names no number the specification may move.
    const heading = headings.products.en;
    const held = findSection(parseSpec(enSource, 'spec/iadd.md'), heading);
    expect(held.number).toMatch(/^\d+$/);
    const number = String(Number(held.number) + 1);
    const moved = withHeading(enSource, heading, (line) => line.replace(`${held.number}.`, `${number}.`));
    const spec = parseSpec(moved, 'spec/iadd.md');
    const found = findSection(spec, heading);
    expect(found.number).toBe(number);
    expect(found.anchor).toBe(`${number}-${heading.toLowerCase()}`);
    expect(productsPart('en', spec).products.length).toBeGreaterThan(0);
  });

  it('throws on a renamed heading, naming the file and the heading', () => {
    const heading = headings.line.en;
    const renamed = withHeading(enSource, heading, (line) => `${line} again`);
    expect(() => linePart('en', parseSpec(renamed, 'spec/iadd.md'))).toThrow(
      `spec/iadd.md: the heading "${heading}" matched 0 headings, and exactly one must match`,
    );
  });

  it('throws on a heading that matches twice, naming the count', () => {
    const heading = headings.products.ko;
    const twice = `${koSource}\n\n## 9. ${heading}\n`;
    expect(() => productsPart('ko', parseSpec(twice, 'spec/iadd.ko.md'))).toThrow(
      `spec/iadd.ko.md: the heading "${heading}" matched 2 headings, and exactly one must match`,
    );
  });

  it('takes the nodes up to the next heading of the same or a higher level', () => {
    const spec = parseSpec('# T\n\n## 1. A\n\nOne.\n\n### B\n\nTwo.\n\n## 2. C\n\nThree.\n', 'spec/iadd.md');
    const a = findSection(spec, 'A').nodes;
    expect(a.map((n) => n.type)).toEqual(['paragraph', 'heading', 'paragraph']);
    expect(findSection(spec, 'B').nodes.map((n) => plain([n]))).toEqual(['Two.']);
  });

  it('gives a sub-heading no number', () => {
    const spec = parseSpec('# T\n\n## 1. A\n\n### B\n', 'spec/iadd.md');
    expect(findSection(spec, 'A').number).toBe('1');
    expect(findSection(spec, 'B').number).toBeNull();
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

  it('labels each body cell of a table with its column header', () => {
    const spec = parseSpec('# T\n\n| | A `x` | B |\n|---|---|---|\n| r | 1 | 2 |\n| s | 3 | 4 |\n', 'spec/iadd.md');
    const html = render('en', spec.tree.children.slice(1));
    expect(html.match(/<td data-label="">/g)).toHaveLength(2);
    expect(html.match(/<td data-label="A x">/g)).toHaveLength(2);
    expect(html.match(/<td data-label="B">/g)).toHaveLength(2);
    expect(html).not.toMatch(/<th[^>]*data-label/);
  });

  it('renders phrasing inline, with no break before the punctuation after code', () => {
    const spec = parseSpec('# T\n\n**Lead `two`.** Body.\n', 'spec/iadd.md');
    const [paragraph] = spec.tree.children.slice(1);
    expect(paragraph.type).toBe('paragraph');
    if (paragraph.type !== 'paragraph') return;
    const strong = paragraph.children[0];
    expect(strong.type).toBe('strong');
    if (strong.type !== 'strong') return;
    expect(inline('en', strong.children)).toBe('Lead <code>two</code>.');
  });
});

describe('the line', () => {
  const fixture = (line: string) => parseSpec(`# T\n\n## P\n\n**Lead.** ${line}\n\nMore.\n`, 'spec/iadd.md');

  it('cuts the italic line of the first paragraph at its first colon', () => {
    const spec = fixture('*A name: the claim here: and on.*');
    expect(lineOf(findSection(spec, 'P').nodes, spec.file)).toEqual({ name: 'A name', claim: 'the claim here: and on.' });
  });

  it('throws where the first paragraph holds no italic line, naming the file', () => {
    const spec = fixture('No italic here.');
    expect(() => lineOf(findSection(spec, 'P').nodes, spec.file)).toThrow(
      'spec/iadd.md: the section’s first paragraph holds no italic line',
    );
  });

  it('throws where the italic line holds no colon, or nothing on one side of it', () => {
    const none = fixture('*A name and a claim.*');
    expect(() => lineOf(findSection(none, 'P').nodes, none.file)).toThrow(
      'spec/iadd.md: the italic line “A name and a claim.” holds no colon',
    );
    const empty = fixture('*A name:*');
    expect(() => lineOf(findSection(empty, 'P').nodes, empty.file)).toThrow(
      'spec/iadd.md: the italic line “A name:” is not cut into a name and a claim at its colon',
    );
  });

  for (const lang of langs) {
    it(`reads the ${lang} line: its paragraph as plain text, its lead, and the name before its colon`, () => {
      const line = linePart(lang);
      expect(line.name.length).toBeGreaterThan(0);
      expect(line.name).not.toContain(':');
      expect(line.text).toContain(`${line.name}: `);
      expect(line.text.startsWith(line.lead)).toBe(true);
      expect(line.text).not.toMatch(/[*_<>]/);
      expect(line.section).toEqual(section(lang, headings.line[lang]));
    });
  }

  it('throws where the line’s section holds no paragraph, naming the file, the heading and the part', () => {
    const heading = headings.line.ko;
    const spec = parseSpec(`# T\n\n## 1. ${heading}\n\n- a\n`, 'spec/iadd.ko.md');
    expect(() => linePart('ko', spec)).toThrow(`spec/iadd.ko.md: the part "line" keeps no node of the section "${heading}"`);
  });
});

describe('the two tones', () => {
  it('cuts a line where its declared words begin', () => {
    expect(tonesOf('one two three', 'two three', 'spec/iadd.md', 'p')).toEqual(['one ', 'two three']);
  });

  it('throws where the line does not hold the words, naming the file, the part and the words', () => {
    expect(() => tonesOf('one two', 'three', 'spec/iadd.md', 'line')).toThrow(
      'spec/iadd.md: the part "line" splits its line at “three”, which the line holds 0 times, and exactly once is needed',
    );
  });

  it('throws where the line holds the words twice', () => {
    expect(() => tonesOf('a b a b', 'a b', 'spec/iadd.ko.md', 'line')).toThrow(
      'spec/iadd.ko.md: the part "line" splits its line at “a b”, which the line holds 2 times, and exactly once is needed',
    );
  });
});

describe('the counts', () => {
  for (const lang of langs) {
    it(`counts the ${lang} invariants as the length of their list`, () => {
      const items = itemsOf(section(lang, headings.invariants[lang]).nodes, files[lang]);
      expect(invariantCount(lang)).toBe(items.length);
      expect(items.length).toBeGreaterThan(1);
    });
  }

  it('follows the list when an item goes', () => {
    const heading = headings.invariants.en;
    const spec = parseSpec(`# T\n\n## 5. ${heading}\n\n1. **One.** a\n2. **Two.** b\n3. **Three.** c\n`, 'spec/iadd.md');
    expect(invariantCount('en', spec)).toBe(3);
    const fewer = parseSpec(`# T\n\n## 5. ${heading}\n\n1. **One.** a\n2. **Two.** b\n`, 'spec/iadd.md');
    expect(invariantCount('en', fewer)).toBe(2);
  });

  it('writes a number as each language writes it in a phrase', () => {
    expect([2, 7, 11].map((n) => count('en', n))).toEqual(['two', 'seven', 'eleven']);
    expect([2, 7, 11].map((n) => count('ko', n))).toEqual(['두', '일곱', '열한']);
    expect(count('en', 40)).toBe('40');
    expect(count('ko', 40)).toBe('40');
  });

  it('joins a list as each language joins it', () => {
    const joined = (lang: Lang, items: string[]) => items.map((x, i) => x + listSeparator(lang, i, items.length)).join('');
    expect(joined('en', ['a', 'b'])).toBe('a and b');
    expect(joined('en', ['a', 'b', 'c'])).toBe('a, b and c');
    expect(joined('ko', ['a', 'b', 'c'])).toBe('a, b, c');
    expect(joined('en', ['a'])).toBe('a');
  });
});

describe('the products', () => {
  const table = (rows: string) => `# T\n\n## 8. P\n\nLead.\n\n| Product | Harness | Def |\n|---|---|---|\n${rows}\n`;

  it('reads each row: the name and link of the first cell, the harness, and the definition', () => {
    const spec = parseSpec(table('| [`a`](https://a.example/) | an app | `x.md` |\n| [B](https://b.example/) | a tool | y |'), 'spec/iadd.md');
    const products = productsOf(findSection(spec, 'P').nodes, spec.file);
    expect(products.map(({ name, href, harness }) => ({ name, href, harness }))).toEqual([
      { name: 'a', href: 'https://a.example/', harness: 'an app' },
      { name: 'B', href: 'https://b.example/', harness: 'a tool' },
    ]);
    expect(inline('en', products[0].definition)).toBe('<code>x.md</code>');
    // The card's picture shows the first path the definition names, where it
    // names one.
    expect(products.map((p) => p.path)).toEqual(['x.md', null]);
  });

  it('throws where a row names no link or no harness, naming the file and the row', () => {
    const noLink = parseSpec(table('| [a](https://a.example/) | x | y |\n| b | x | y |'), 'spec/iadd.md');
    expect(() => productsOf(findSection(noLink, 'P').nodes, noLink.file)).toThrow(
      'spec/iadd.md: row 2 of the products table names no link',
    );
    const noHarness = parseSpec(table('| [a](https://a.example/) |  | y |'), 'spec/iadd.md');
    expect(() => productsOf(findSection(noHarness, 'P').nodes, noHarness.file)).toThrow(
      'spec/iadd.md: row 1 of the products table names no harness',
    );
  });

  it('throws where the section holds no table, naming the file, the heading and the part', () => {
    const heading = headings.products.en;
    const spec = parseSpec(`# T\n\n## 8. ${heading}\n\nNo table.\n`, 'spec/iadd.md');
    expect(() => productsPart('en', spec)).toThrow(`spec/iadd.md: the part "products" keeps no node of the section "${heading}"`);
  });

  it('reads the same products, with the same links, from both files', () => {
    const [en, ko] = langs.map((lang) => productsPart(lang).products);
    expect(en.length).toBeGreaterThan(1);
    expect(ko.map((p) => [p.name, p.href])).toEqual(en.map((p) => [p.name, p.href]));
    for (const p of [...en, ...ko]) {
      expect(p.href).toMatch(/^https:\/\//);
      expect(p.harness.length).toBeGreaterThan(0);
      expect(p.definition.length).toBeGreaterThan(0);
    }
  });
});

describe('the diagram’s steps', () => {
  const diagram = '# T\n\n## P\n\n```\na ─▶ b c ─▶ d\n     ▲\n     └─ a caption\n```\n\nAfter.\n';

  it('splits the diagram’s first line at each arrow', () => {
    const spec = parseSpec(diagram, 'spec/iadd.md');
    expect(stepsOf(findSection(spec, 'P').nodes, spec.file)).toEqual(['a', 'b c', 'd']);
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
});

describe('the stations', () => {
  const steps = ['a', 'b', 'c', 'd'];
  const station = (...s: string[]) => ({ steps: s });

  it('returns the stations where their steps, joined in order, are the diagram’s', () => {
    const stations = [station('a', 'b'), station('c'), station('d')];
    expect(stationsOf(stations, steps, 'spec/iadd.md')).toBe(stations);
  });

  it('throws on a renamed step, naming the file and the step', () => {
    expect(() => stationsOf([station('a', 'b'), station('x'), station('d')], steps, 'spec/iadd.md')).toThrow(
      'spec/iadd.md: the diagram’s step 3 reads “c”, and the stations name “x” there',
    );
  });

  it('throws on a step the diagram adds, naming the file and the step', () => {
    expect(() => stationsOf([station('a', 'b'), station('c')], steps, 'spec/iadd.ko.md')).toThrow(
      'spec/iadd.ko.md: the diagram’s step 4 reads “d”, and no station names it',
    );
  });

  it('throws on a step the diagram drops, naming the step', () => {
    expect(() => stationsOf([station('a', 'b'), station('c', 'd', 'e')], steps, 'spec/iadd.md')).toThrow(
      'spec/iadd.md: the stations name “e” after the diagram’s last step',
    );
  });

  it('throws on steps in another order', () => {
    expect(() => stationsOf([station('b', 'a'), station('c', 'd')], steps, 'spec/iadd.md')).toThrow(
      'spec/iadd.md: the diagram’s step 1 reads “a”, and the stations name “b” there',
    );
  });

  it('throws on a station that stands for no step, naming the station', () => {
    expect(() => stationsOf([station('a', 'b'), station(), station('c', 'd')], steps, 'spec/iadd.md')).toThrow(
      'spec/iadd.md: station 2 stands for no step of the diagram',
    );
  });

  for (const lang of langs) {
    it(`reads the ${lang} diagram, and its stations name its steps in order`, () => {
      const how = howPart(lang);
      const diagram = stepsOf(section(lang, headings.how[lang]).nodes, files[lang]);
      expect(diagram.length).toBeGreaterThan(how.stations.length);
      expect(how.stations.flatMap((s) => s.steps)).toEqual(diagram);
      expect(how.section).toEqual(section(lang, headings.how[lang]));
      // The heading is the diagram's own, so the section's link leads to the
      // diagram and not to a section that holds it under a sub-heading.
      const types = how.section.nodes.map((n) => n.type);
      expect(types).toContain('code');
      expect(types.slice(0, types.indexOf('code'))).not.toContain('heading');
    });

    it(`fails the ${lang} part where a step of the diagram is renamed or added`, () => {
      const [first] = stations[lang][0].steps;
      const renamed = sources[lang].replace(`${first} ─▶`, `${first}s ─▶`);
      expect(renamed).not.toBe(sources[lang]);
      expect(() => howPart(lang, parseSpec(renamed, files[lang]))).toThrow(
        `${files[lang]}: the diagram’s step 1 reads “${first}s”, and the stations name “${first}” there`,
      );
      const last = stations[lang].at(-1)!.steps.at(-1)!;
      const added = sources[lang].replace(`─▶ ${last}`, `─▶ ${last} ─▶ more`);
      expect(added).not.toBe(sources[lang]);
      expect(() => howPart(lang, parseSpec(added, files[lang]))).toThrow('and no station names it');
    });

    it(`gives each ${lang} station its own copy and its own panel`, () => {
      expect(ui[lang].how.stations).toHaveLength(stations[lang].length);
      expect(ui[lang].how.panels).toHaveLength(stations[lang].length);
    });
  }

  it('throws where the section holds no diagram, naming the file', () => {
    const heading = headings.how.en;
    const spec = parseSpec(`# T\n\n## 1. A\n\n### ${heading}\n\nNo diagram.\n`, 'spec/iadd.md');
    expect(() => howPart('en', spec)).toThrow('spec/iadd.md: the section holds no diagram');
  });
});

describe('the items of an ordered list', () => {
  const list = '# T\n\n## P\n\n1. **Lead one.** Body one.\n2. **Lead `two`.** Body [x](#a).\n\n   More of two.\n';

  it('splits each item into its bold lead and the rest', () => {
    const spec = parseSpec(list, 'spec/iadd.md');
    const items = itemsOf(findSection(spec, 'P').nodes, spec.file);
    expect(items.map((i) => i.n)).toEqual([1, 2]);
    expect(inline('en', items[0].lead)).toBe('Lead one.');
    expect(render('en', items[0].body)).toBe('<p>Body one.</p>');
    expect(inline('en', items[1].lead)).toBe('Lead <code>two</code>.');
    expect(render('en', items[1].body)).toBe(`<p>Body <a href="${base}iadd.md#a">x</a>.</p>\n<p>More of two.</p>`);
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
});

describe('the first sentence of an item', () => {
  const list = [
    '# T',
    '',
    '## P',
    '',
    '1. **One.** Costs 2.5 units, kept `a.b` whole. Then more.',
    '2. **Two.** A body with no stop',
    '3. **Three.**',
    '4. **Four.** Ends here.',
    '',
    '   A second paragraph.',
    '',
    '5. **Five.** Runs on.`x` past a stop that touches code. Then more.',
    '',
  ].join('\n');
  const items = () => {
    const spec = parseSpec(list, 'spec/iadd.md');
    return itemsOf(findSection(spec, 'P').nodes, spec.file);
  };

  it('cuts the body at its first full stop that ends a sentence, with inline code kept', () => {
    expect(inline('en', items()[0].first)).toBe('Costs 2.5 units, kept <code>a.b</code> whole.');
    // A full stop with no space after it, before the next node, ends nothing.
    expect(inline('en', items()[4].first)).toBe('Runs on.<code>x</code> past a stop that touches code.');
  });

  it('takes the whole opening paragraph where it holds no full stop, and nothing where the item holds no body', () => {
    const [, two, three, four] = items();
    expect(inline('en', two.first)).toBe('A body with no stop');
    expect(three.first).toEqual([]);
    expect(inline('en', four.first)).toBe('Ends here.');
  });

  for (const lang of langs) {
    for (const key of ['invariants', 'principles'] as const) {
      it(`reads each ${lang} item of ${key} as its lead and its first sentence`, () => {
        const part = key === 'invariants' ? invariantsPart(lang) : principlesPart(lang);
        expect(part.items.length).toBeGreaterThan(1);
        expect(part.section).toEqual(section(lang, headings[key][lang]));
        for (const item of part.items) {
          const body = plain(item.body);
          const first = plain([{ type: 'paragraph', children: item.first }]);
          expect(plain([{ type: 'paragraph', children: item.lead }]).length).toBeGreaterThan(0);
          expect(first.endsWith('.')).toBe(true);
          expect(body.startsWith(first)).toBe(true);
        }
        // Some item says more than its first sentence, so the cut is not the
        // whole body.
        expect(part.items.some((i) => plain(i.body).length > plain([{ type: 'paragraph', children: i.first }]).length)).toBe(
          true,
        );
      });
    }
  }

  it('throws where an item of a part holds no sentence after its lead, naming the file, the part and the item', () => {
    const heading = headings.principles.ko;
    const spec = parseSpec(`# T\n\n## 4. ${heading}\n\n1. **One.** a.\n2. **Two.**\n`, 'spec/iadd.ko.md');
    expect(() => principlesPart('ko', spec)).toThrow('spec/iadd.ko.md: item 2 of the part "principles" holds no sentence after its lead');
  });

  it('shows the changed lead where the specification rewrites principle 1’s', () => {
    const [first] = principlesPart('en').items;
    const lead = plain([{ type: 'paragraph', children: first.lead }]);
    const changed = enSource.replace(`1. **${lead}**`, '1. **A rewritten lead of `one`.**');
    expect(changed).not.toBe(enSource);
    const read = principlesPart('en', parseSpec(changed, 'spec/iadd.md')).items[0];
    expect(inline('en', read.lead)).toBe('A rewritten lead of <code>one</code>.');
  });
});

describe('Why', () => {
  const fixture = (first: string) => parseSpec(`# T\n\n## P\n\n${first}\n\nMore.\n`, 'spec/iadd.md');

  it('reads the bold lead that opens the section’s first paragraph', () => {
    const spec = fixture('**A lead of `three` words.** And a body.');
    expect(leadOf(findSection(spec, 'P').nodes, spec.file)).toBe('A lead of three words.');
  });

  it('throws where the first paragraph opens with no bold lead, naming the file', () => {
    const spec = fixture('No lead. **Bold later.**');
    expect(() => leadOf(findSection(spec, 'P').nodes, spec.file)).toThrow(
      'spec/iadd.md: the section’s first paragraph opens with no bold lead',
    );
  });

  for (const lang of langs) {
    it(`reads the ${lang} heading in two tones and the reasons under it`, () => {
      const why = whyPart(lang);
      expect(why.section).toEqual(section(lang, headings.why[lang]));
      expect(why.heading[1]).toBe(tones.why[lang]);
      expect(why.heading[0].length).toBeGreaterThan(0);
      expect(why.heading.join('')).toBe(leadOf(why.section.nodes, files[lang]));
      expect(why.reasons).toEqual(itemsOf(section(lang, headings.reasons[lang]).nodes, files[lang]));
      expect(why.reasons.length).toBeGreaterThan(1);
    });

    it(`reads the ${lang} reasons from the sub-section, not from a list that stands before it`, () => {
      const { reasons } = whyPart(lang);
      const lead = whyPart(lang).heading.join('');
      const before = sources[lang].replace(`**${lead}**`, `**${lead}**\n\n1. **An earlier list.** Its body.\n\nAfter the list.`);
      expect(before).not.toBe(sources[lang]);
      const read = whyPart(lang, parseSpec(before, files[lang])).reasons;
      expect(read.map((r) => plain(r.body))).toEqual(reasons.map((r) => plain(r.body)));
    });

    it(`fails the ${lang} heading where the specification drops or repeats its declared words`, () => {
      const lead = whyPart(lang).heading.join('');
      const dropped = sources[lang].replace(`**${lead}**`, `**${whyPart(lang).heading[0]}reworded.**`);
      expect(dropped).not.toBe(sources[lang]);
      expect(() => whyPart(lang, parseSpec(dropped, files[lang]))).toThrow(
        `${files[lang]}: the part "why" splits its line at “${tones.why[lang]}”, which the line holds 0 times`,
      );
      const twice = sources[lang].replace(`**${lead}**`, `**${lead} ${tones.why[lang]}**`);
      expect(() => whyPart(lang, parseSpec(twice, files[lang]))).toThrow('which the line holds 2 times');
    });
  }
});

describe('the title', () => {
  const fixture = (source: string) => parseSpec(source, 'spec/iadd.md');

  it('cuts the one depth-1 heading at its first colon and splits the name at each space and hyphen', () => {
    const title = titleOf(fixture('# IADD: Independent AI-Driven Development\n\n## P\n'));
    expect(title.acronym).toBe('IADD');
    expect(title.name).toBe('Independent AI-Driven Development');
    expect(title.words).toEqual([
      { initial: 'I', rest: 'ndependent', sep: ' ' },
      { initial: 'A', rest: 'I', sep: '-' },
      { initial: 'D', rest: 'riven', sep: ' ' },
      { initial: 'D', rest: 'evelopment', sep: '' },
    ]);
    expect(title.words.map((w) => w.initial + w.rest + w.sep).join('')).toBe(title.name);
  });

  it('throws where the file holds no depth-1 heading, or more than one, naming the file', () => {
    expect(() => titleOf(fixture('## P\n'))).toThrow('spec/iadd.md: the file holds 0 depth-1 headings, and exactly one is needed');
    expect(() => titleOf(fixture('# A: Aa\n\n# B: Bb\n'))).toThrow(
      'spec/iadd.md: the file holds 2 depth-1 headings, and exactly one is needed',
    );
  });

  it('throws where the title holds no colon, or nothing on one side of it', () => {
    expect(() => titleOf(fixture('# IADD Independent AI-Driven Development\n'))).toThrow(
      'spec/iadd.md: the title “IADD Independent AI-Driven Development” holds no colon',
    );
    expect(() => titleOf(fixture('# IADD:\n'))).toThrow('spec/iadd.md: the title “IADD:” is not cut into an acronym and a name at its colon');
  });

  it('throws where the initials of the name do not spell the text before the colon', () => {
    expect(() => titleOf(fixture('# IADD: Independent AI-Driven Delivery Pipeline\n'))).toThrow(
      'spec/iadd.md: the initials “IADDP” of the title’s name do not spell its acronym “IADD”',
    );
  });

  for (const lang of langs) {
    it(`reads the ${lang} title through the name part, in English`, () => {
      const { name, words, acronym } = namePart(lang);
      expect(acronym).toBe('IADD');
      expect(name).toBe('Independent AI-Driven Development');
      expect(words.map((w) => w.initial).join('')).toBe(acronym);
    });
  }
});

describe('Your part', () => {
  for (const lang of langs) {
    // The section's own copy restates the sub-section, and reads its heading
    // for the link's anchor alone.
    it(`links the ${lang} sub-section on what IADD asks of the person, in the file of its language`, () => {
      const { section: found } = asksPart(lang);
      expect(found).toEqual(section(lang, headings.asks[lang]));
      expect(found.number).toBeNull();
      expect(anchors(lang).has(found.anchor)).toBe(true);
      expect(found.href).toBe(`${base}${files[lang].replace('spec/', '')}#${found.anchor}`);
    });
  }
});

describe('the FAQ', () => {
  for (const lang of langs) {
    // One answer says what a cleared inspection means in own copy, and links
    // the sub-section for what it leaves out.
    it(`links the ${lang} sub-section on what a cleared inspection promises, in the file of its language`, () => {
      const { section: found } = promisesPart(lang);
      expect(found).toEqual(section(lang, headings.promises[lang]));
      expect(found.number).toBeNull();
      expect(found.href).toBe(`${base}${files[lang].replace('spec/', '')}#${found.anchor}`);
      expect(ui[lang].faq.items.filter((item) => item.promises)).toHaveLength(1);
    });
  }
});

describe('the tables', () => {
  const fixture = (body: string) => parseSpec(`# T\n\n## P\n\n${body}\n`, 'spec/iadd.md');

  it('reads the first table’s header and rows', () => {
    const spec = fixture('Before.\n\n| | A `x` | B |\n|---|---|---|\n| r | 1 | 2 |\n\n| | C |\n|---|---|\n| s | 3 |');
    const table = tableOf(findSection(spec, 'P').nodes, spec.file);
    expect(table.header).toEqual(['', 'A x', 'B']);
    expect(table.rows).toEqual([['r', '1', '2']]);
    expect(table.table.type).toBe('table');
  });

  it('throws where the section holds no table, naming the file', () => {
    const spec = fixture('No table.');
    expect(() => tableOf(findSection(spec, 'P').nodes, spec.file)).toThrow('spec/iadd.md: the section holds no table');
  });

  for (const lang of langs) {
    it(`reads the ${lang} comparison: its table, each body cell labelled with its header, and the paragraph before it`, () => {
      const differs = differsPart(lang);
      expect(differs.section).toEqual(section(lang, headings.differs[lang]));
      const { header, rows: body } = tableOf(differs.section.nodes, files[lang]);
      expect(header.length).toBeGreaterThan(2);
      expect(body.length).toBeGreaterThan(1);
      const html = render(lang, [differs.table]);
      for (const label of header) {
        expect(html.match(new RegExp(`<td data-label="${label.replace(/[()]/g, '\\$&')}">`, 'g'))).toHaveLength(body.length);
      }
      expect(differs.note.length).toBeGreaterThan(0);
      const at = differs.section.nodes.indexOf(differs.table);
      expect(at).toBeGreaterThan(0);
      expect(differs.note.every((n) => n.type === 'paragraph' && differs.section.nodes.indexOf(n) < at)).toBe(true);
    });
  }

  it('throws where the comparison holds no paragraph before its table, naming the file, the heading and the part', () => {
    const heading = headings.differs.en;
    const spec = parseSpec(`# T\n\n## 3. ${heading}\n\n| | A |\n|---|---|\n| r | 1 |\n\nAfter.\n`, 'spec/iadd.md');
    expect(() => differsPart('en', spec)).toThrow(`spec/iadd.md: the part "differs" keeps no node of the section "${heading}"`);
  });
});

describe('the names row and the states', () => {
  const table = (rows: string) => `# T\n\n## 7. N\n\n### The names\n\n| Name | Meaning |\n|---|---|\n${rows}\n`;
  const states = '*One*: the first. *Two*: the second, with `code`. *Three*: the third';

  it('finds the one row of any table whose first cell reads the text, and the anchor of the heading it stands under', () => {
    const spec = parseSpec(table(`| a, b | x |\n| a | ${states} |`), 'spec/iadd.md');
    const row = rowOf(spec, 'a');
    expect(row.cells.map((c) => plain([{ type: 'paragraph', children: c.children }]))).toEqual(['a', states.replace(/[*`]/g, '')]);
    expect(row.anchor).toBe('the-names');
  });

  it('throws where the row matches other than once, naming the file, the row and the count', () => {
    const spec = parseSpec(table('| a | x |\n| a | y |'), 'spec/iadd.md');
    expect(() => rowOf(spec, 'a')).toThrow('spec/iadd.md: the row "a" matched 2 rows, and exactly one must match');
    expect(() => rowOf(spec, 'b')).toThrow('spec/iadd.md: the row "b" matched 0 rows, and exactly one must match');
    // A header is not a row.
    expect(() => rowOf(spec, 'Name')).toThrow('spec/iadd.md: the row "Name" matched 0 rows, and exactly one must match');
  });

  it('reads three states, each opened by an italic name and a colon', () => {
    const spec = parseSpec(table(`| a | Lead in. ${states} |`), 'spec/iadd.md');
    expect(statesOf(rowOf(spec, 'a').cells[1], spec.file)).toEqual([
      { name: 'One', definition: 'the first.' },
      { name: 'Two', definition: 'the second, with code.' },
      { name: 'Three', definition: 'the third' },
    ]);
  });

  it('throws where the cell does not yield three states, or a name is not followed by its colon', () => {
    const two = parseSpec(table('| a | *One*: x. *Two*: y |'), 'spec/iadd.ko.md');
    expect(() => statesOf(rowOf(two, 'a').cells[1], two.file)).toThrow(
      'spec/iadd.ko.md: the states cell yields 2 states, and three are needed',
    );
    const noColon = parseSpec(table('| a | *One*: x. *Two* y. *Three*: z |'), 'spec/iadd.md');
    expect(() => statesOf(rowOf(noColon, 'a').cells[1], noColon.file)).toThrow(
      'spec/iadd.md: the state “Two” is not followed by a colon and its definition',
    );
  });

  for (const lang of langs) {
    it(`reads the ${lang} states from the names row, in the order its first cell names them`, () => {
      const part = statesPart(lang);
      expect(part.states.map((s) => s.name.toLowerCase())).toEqual(rows.states[lang].split(', '));
      for (const s of part.states) expect(s.definition.length).toBeGreaterThan(s.name.length);
      expect(anchors(lang).has(part.href.split('#')[1])).toBe(true);
      expect(part.href).toBe(specHref(lang, rowOf(specOf(lang), rows.states[lang]).anchor));
    });

    it(`fails the ${lang} part where the names row’s first cell changes`, () => {
      const changed = sources[lang].replace(`| ${rows.states[lang]} |`, `| ${rows.states[lang]}, more |`);
      expect(changed).not.toBe(sources[lang]);
      expect(() => statesPart(lang, parseSpec(changed, files[lang]))).toThrow(
        `${files[lang]}: the row "${rows.states[lang]}" matched 0 rows, and exactly one must match`,
      );
    });

    it(`gives each ${lang} state its own verdict, and each commit of the graph a chip or none for each state`, () => {
      const copy = ui[lang].commit;
      expect(copy.verdicts).toHaveLength(statesPart(lang).states.length);
      for (const c of copy.commits) expect(c.chips).toHaveLength(statesPart(lang).states.length);
    });
  }
});

describe('the headings that state a count', () => {
  for (const lang of langs) {
    it(`writes each ${lang} count as the length of the list it counts`, () => {
      const t = ui[lang];
      const counted = [
        [t.invariants.heading, invariantsPart(lang).items.length],
        [t.principles.heading, principlesPart(lang).items.length],
        [t.products.heading, productsPart(lang).products.length],
      ] as const;
      for (const [heading, n] of counted) {
        // A count that opens a sentence takes a capital.
        expect(heading(n).join('').toLowerCase()).toContain(count(lang, n));
        expect(heading(n + 1).join('').toLowerCase()).toContain(count(lang, n + 1));
      }
      expect(invariantCount(lang)).toBe(invariantsPart(lang).items.length);
    });
  }
});

describe('the Korean copy', () => {
  // The Korean page addresses the reader without a pronoun, or as 사람, as
  // the specification writes, and never as 당신 (`frame/plan.md`
  // *Judgments of the run*, the row on round 4).
  it('addresses the reader without 당신', () => {
    const strings: string[] = [];
    const walk = (value: unknown): void => {
      if (typeof value === 'string') strings.push(value);
      else if (typeof value === 'function') walk(value(2));
      else if (Array.isArray(value)) value.forEach(walk);
      else if (value && typeof value === 'object') Object.values(value).forEach(walk);
    };
    walk(ui.ko);
    expect(strings.length).toBeGreaterThan(300);
    expect(strings.filter((s) => s.includes('당신'))).toEqual([]);
  });
});

describe('meta', () => {
  it('takes the title from the line’s bold lead and the description from its paragraph', () => {
    for (const lang of langs) {
      const { title, description } = meta(lang);
      expect(title.length).toBeGreaterThan(0);
      expect(title.endsWith('.')).toBe(false);
      expect(description.startsWith(title)).toBe(true);
      expect(description).toBe(linePart(lang).text);
      expect(description.length).toBeGreaterThan(title.length);
    }
  });

  it('reads the language’s own file', () => {
    expect(specOf('en').file).toBe('spec/iadd.md');
    expect(meta('ko').description).not.toBe(meta('en').description);
  });
});
