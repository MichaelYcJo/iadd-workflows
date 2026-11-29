// What `no-copied-sentence.test.ts` compares: the specification's sentences,
// and the text files of a directory tree.
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import type { Root, Table, TableCell } from 'mdast';
import { toString } from 'mdast-util-to-string';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';

// The fewest words a run of text needs to count as a sentence here.
export const minWords = 3;

const skippedDirectories = new Set(['node_modules', 'dist', '.astro', 'test-results', 'playwright-report']);
const skippedFiles = new Set(['pnpm-lock.yaml']);

const collapse = (text: string) => text.replace(/\s+/g, ' ').trim();

// The header cell that opens the table of the method's names, in each
// language of the specification.
const nameHeaders = new Set(['Name', '이름']);

// The first-column cells of the names table: the method's names, which the
// site writes as the specification names them.
function nameCells(tree: Root): Set<TableCell> {
  const cells = new Set<TableCell>();
  visit(tree, 'table', (table: Table) => {
    const [header, ...rows] = table.children;
    if (!header || !nameHeaders.has(toString(header.children[0]).trim())) return;
    for (const row of rows) if (row.children[0]) cells.add(row.children[0]);
  });
  return cells;
}

export function namesOf(source: string): string[] {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(source) as Root;
  return [...nameCells(tree)].map((cell) => collapse(toString(cell)));
}

// A sentence is a run of a paragraph's, a list item's or a table cell's text
// up to `.`, `!` or `?`. A list item's text stands in the paragraphs it holds.
// The cells of the method's names are not sentences, and are left out.
export function sentences(source: string): string[] {
  const tree = unified().use(remarkParse).use(remarkGfm).parse(source) as Root;
  const names = nameCells(tree);
  const found = new Set<string>();
  visit(tree, ['paragraph', 'tableCell'], (node) => {
    if (node.type === 'tableCell' && names.has(node)) return;
    for (const run of collapse(toString(node)).split(/[.!?]/)) {
      const sentence = run.trim();
      if (sentence.split(' ').filter(Boolean).length >= minWords) found.add(sentence);
    }
  });
  return [...found];
}

export interface TextFile {
  path: string;
  text: string;
}

// Every file under `root` outside the skipped directories and files, its
// path relative to `root`, read as UTF-8.
export function textFiles(root: string): TextFile[] {
  const files: TextFile[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (!skippedDirectories.has(entry.name)) walk(path);
      } else if (entry.isFile() && !skippedFiles.has(entry.name)) {
        files.push({ path: relative(root, path), text: readFileSync(path, 'utf8') });
      }
    }
  };
  walk(root);
  return files;
}

// Each place a sentence stands in a file, compared with whitespace collapsed.
export function copies(files: TextFile[], wanted: string[]): string[] {
  const found: string[] = [];
  for (const file of files) {
    const text = collapse(file.text);
    for (const sentence of wanted) {
      if (text.includes(sentence)) found.push(`${file.path}: ${sentence}`);
    }
  }
  return found;
}
