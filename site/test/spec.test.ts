import { describe, expect, it } from 'vitest';
import enSource from '../../spec/iadd.md?raw';
import koSource from '../../spec/iadd.ko.md?raw';
import {
  anchors,
  findSection,
  inline,
  itemsOf,
  lineOf,
  parseSpec,
  plain,
  productsOf,
  render,
  section,
  specHref,
  specOf,
  stationsOf,
  stepsOf,
  tonesOf,
  type Lang,
} from '../src/lib/spec';
import { headings, howPart, invariantCount, linePart, meta, productsPart, stations, tones } from '../src/content/page';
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
    it(`reads the ${lang} line: a name, and a claim in two tones that end with the declared words`, () => {
      const line = linePart(lang);
      expect(line.name.length).toBeGreaterThan(0);
      expect(line.name).not.toContain(':');
      expect(line.claim[1]).toBe(tones.line[lang]);
      expect(line.claim[0].length).toBeGreaterThan(0);
      expect(line.text).toContain(`${line.name}: ${line.claim.join('')}`);
      expect(line.text.startsWith(line.lead)).toBe(true);
      expect(line.text).not.toMatch(/[*_<>]/);
      expect(line.section).toEqual(section(lang, headings.line[lang]));
    });
  }

  it('shows the changed claim where the specification rewrites it', () => {
    const { name, claim } = linePart('en');
    const changed = enSource.replace(`*${name}: ${claim.join('')}*`, `*${name}: a rewritten claim of ${tones.line.en}*`);
    expect(changed).not.toBe(enSource);
    expect(linePart('en', parseSpec(changed, 'spec/iadd.md')).claim).toEqual(['a rewritten claim of ', tones.line.en]);
  });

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

  for (const lang of langs) {
    it(`fails the ${lang} line where the specification drops or repeats its declared words`, () => {
      const { name, claim } = linePart(lang);
      const whole = claim.join('');
      const dropped = sources[lang].replace(`*${name}: ${whole}*`, `*${name}: ${claim[0]}reworded.*`);
      expect(dropped).not.toBe(sources[lang]);
      expect(() => linePart(lang, parseSpec(dropped, files[lang]))).toThrow(
        `${files[lang]}: the part "line" splits its line at “${tones.line[lang]}”, which the line holds 0 times`,
      );
      const twice = sources[lang].replace(`*${name}: ${whole}*`, `*${name}: ${whole} ${tones.line[lang]}*`);
      expect(() => linePart(lang, parseSpec(twice, files[lang]))).toThrow('which the line holds 2 times');
    });
  }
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
