import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, describe, expect, it } from 'vitest';
import enSource from '../../spec/iadd.md?raw';
import koSource from '../../spec/iadd.ko.md?raw';
import { copies, minWords, namesOf, sentences, textFiles } from './copied';

const site = fileURLToPath(new URL('..', import.meta.url));
const wanted = [...sentences(enSource), ...sentences(koSource)];

describe('the site copies no sentence of the specification', () => {
  it('reads sentences out of both files', () => {
    expect(sentences(enSource).length).toBeGreaterThan(50);
    expect(sentences(koSource).length).toBeGreaterThan(50);
    expect(wanted.every((s) => s.split(' ').length >= minWords)).toBe(true);
  });

  it('cuts paragraphs, list items and table cells into sentences, and leaves headings out', () => {
    const source = [
      '# A heading of five words',
      '',
      'One two three. Four five six! Too short? Seven eight nine',
      '',
      '- An item of words. Two words',
      '',
      '| Cell one here | Head |',
      '|---|---|',
      '| alpha beta gamma | x |',
    ].join('\n');
    expect(sentences(source)).toEqual([
      'One two three',
      'Four five six',
      'Seven eight nine',
      'An item of words',
      'Cell one here',
      'alpha beta gamma',
    ]);
  });

  it('finds none in any text file under site/', () => {
    const files = textFiles(site);
    expect(files.some((f) => f.path === 'package.json')).toBe(true);
    expect(files.some((f) => f.path.startsWith('node_modules'))).toBe(false);
    expect(copies(files, wanted)).toEqual([]);
  });

  describe('passes a name of the method and fails a sentence beside it', () => {
    const scratch = mkdtempSync(join(tmpdir(), 'iadd-site-names-'));
    afterAll(() => rmSync(scratch, { recursive: true, force: true }));

    for (const [lang, source] of [
      ['en', enSource],
      ['ko', koSource],
    ] as const) {
      it(`plants a ${lang} name of three words or more, and a sentence`, () => {
        // The names are the first cells of the table whose header opens with
        // `Name` or `이름`, read from the specification at run time.
        const name = namesOf(source).find((n) => n.split(' ').length >= minWords);
        expect(name).toBeDefined();
        // A name is a row's first cell.
        expect(source.split('\n').some((row) => row.startsWith(`| ${name} |`))).toBe(true);
        const sentence = sentences(source).at(-1)!;
        const dir = join(scratch, lang);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, 'name.ts'), `export const label = '${name}';\n`);
        writeFileSync(join(dir, 'sentence.ts'), `export const line = '${sentence}.';\n`);
        const found = copies(textFiles(dir), wanted);
        expect(found).toContain(`sentence.ts: ${sentence}`);
        expect(found.filter((c) => c.startsWith('name.ts'))).toEqual([]);
      });
    }
  });

  describe('fails on a sentence planted at run time', () => {
    const scratch = mkdtempSync(join(tmpdir(), 'iadd-site-copied-'));
    afterAll(() => rmSync(scratch, { recursive: true, force: true }));

    for (const [lang, source] of [
      ['en', enSource],
      ['ko', koSource],
    ] as const) {
      it(`names the file and the ${lang} sentence`, () => {
        const sentence = sentences(source).at(-1);
        expect(sentence).toBeDefined();
        const dir = join(scratch, lang, 'src');
        mkdirSync(dir, { recursive: true });
        // The sentence stands between other text and is broken over two
        // lines, so the comparison has to find a part of the file and
        // collapse whitespace to find it.
        writeFileSync(join(dir, 'planted.md'), `Before it.\n\n${sentence!.replace(' ', '\n   ')}. After it.\n`);
        writeFileSync(join(dir, 'clean.ts'), 'export const label = 1;\n');
        const found = copies(textFiles(join(scratch, lang)), wanted);
        expect(found).toContain(`src/planted.md: ${sentence}`);
        expect(found.filter((c) => c.startsWith('src/clean.ts'))).toEqual([]);
      });
    }
  });
});
