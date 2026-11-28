import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, describe, expect, it } from 'vitest';
import enSource from '../../spec/iadd.md?raw';
import koSource from '../../spec/iadd.ko.md?raw';
import { copies, minWords, sentences, textFiles } from './copied';

const site = fileURLToPath(new URL('..', import.meta.url));
const wanted = [...sentences(enSource), ...sentences(koSource)];

describe('the site copies no sentence of the specification', () => {
  it('reads sentences out of both files', () => {
    expect(sentences(enSource).length).toBeGreaterThan(50);
    expect(sentences(koSource).length).toBeGreaterThan(50);
    expect(wanted.every((s) => s.split(' ').length >= minWords)).toBe(true);
  });

  it('finds none in any text file under site/', () => {
    const files = textFiles(site);
    expect(files.some((f) => f.path === 'package.json')).toBe(true);
    expect(files.some((f) => f.path.startsWith('node_modules'))).toBe(false);
    expect(copies(files, wanted)).toEqual([]);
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
        // The sentence is broken over two lines, so the comparison has to
        // collapse whitespace to find it.
        writeFileSync(join(dir, 'planted.md'), `${sentence!.replace(' ', '\n   ')}\n`);
        writeFileSync(join(dir, 'clean.ts'), 'export const label = 1;\n');
        const found = copies(textFiles(join(scratch, lang)), wanted);
        expect(found).toContain(`src/planted.md: ${sentence}`);
        expect(found.filter((c) => c.startsWith('src/clean.ts'))).toEqual([]);
      });
    }
  });
});
