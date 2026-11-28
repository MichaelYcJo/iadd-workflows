import { describe, expect, it } from 'vitest';
import enSource from '../../spec/iadd.md?raw';
import koSource from '../../spec/iadd.ko.md?raw';
import {
  anchors,
  findSection,
  parseSpec,
  render,
  section,
  specHref,
  version,
  type Lang,
} from '../src/lib/spec';
import { bands, meta } from '../src/content/bands';

const sources: Record<Lang, string> = { en: enSource, ko: koSource };
const langs: Lang[] = ['en', 'ko'];
const base = 'https://github.com/MichaelYcJo/iadd-workflows/blob/main/spec/';

describe('a band finds its section', () => {
  for (const lang of langs) {
    for (const band of bands) {
      if (band.kind !== 'spec') continue;
      it(`${band.id} resolves exactly once in the ${lang} file`, () => {
        const found = section(lang, band.heading[lang]);
        expect(found.title).toBe(band.heading[lang]);
        expect(anchors(lang).has(found.anchor)).toBe(true);
        expect(found.href).toBe(specHref(lang, found.anchor));
        expect(band.take(found.nodes).length).toBeGreaterThan(0);
      });
    }
  }

  it('still resolves a heading whose number moved', () => {
    const moved = enSource.replace('## 9. Products', '## 10. Products');
    expect(moved).not.toBe(enSource);
    const found = findSection(parseSpec(moved, 'spec/iadd.md'), 'Products');
    expect(found.number).toBe('10');
    expect(found.anchor).toBe('10-products');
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
});

describe('version', () => {
  it('reads the same MAJOR.MINOR.PATCH from both files', () => {
    expect(version('en')).toMatch(/^\d+\.\d+\.\d+$/);
    expect(version('ko')).toBe(version('en'));
  });

  it('reads the first version in the paragraph under the title', () => {
    const spec = parseSpec('# T\n\n*Specification 3.14.15 · and 9.9.9*\n\nBody 1.0.0.\n', 'spec/iadd.md');
    expect(spec.version()).toBe('3.14.15');
  });

  it('throws where the paragraph under the title holds no version', () => {
    const spec = parseSpec('# T\n\nNo number here.\n\nBody 1.0.0.\n', 'spec/iadd.md');
    expect(() => spec.version()).toThrow('spec/iadd.md: no MAJOR.MINOR.PATCH in the paragraph under the title');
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
