import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

// The contrast of the colours `tokens.css` sets on `:root`, by WCAG 2's
// relative luminance. Each token is read by the kind its name gives it, as
// the file's header states.
const source = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8');

type Rgba = [number, number, number, number];

function parseColour(value: string, name: string): Rgba | undefined {
  const hex = /^#([0-9a-f]{6})$/i.exec(value);
  if (hex) {
    const n = parseInt(hex[1], 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 1];
  }
  const rgba = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)$/.exec(value);
  if (rgba) return [Number(rgba[1]), Number(rgba[2]), Number(rgba[3]), rgba[4] === undefined ? 1 : Number(rgba[4])];
  throw new Error(`tokens.css: ${name} is not a colour this test reads: ${value}`);
}

// The colour tokens of the first `:root` block, the one outside any media
// query.
function colours(css: string): Map<string, Rgba> {
  const root = /(^|\n):root\s*\{([^}]*)\}/.exec(css);
  if (!root) throw new Error('tokens.css: no :root block');
  const found = new Map<string, Rgba>();
  for (const m of root[2].matchAll(/(--color-[\w-]+)\s*:\s*([^;]+);/g)) {
    const colour = parseColour(m[2].trim(), m[1]);
    if (colour) found.set(m[1], colour);
  }
  return found;
}

function over([r, g, b, a]: Rgba, [br, bg, bb]: Rgba): Rgba {
  return [r * a + br * (1 - a), g * a + bg * (1 - a), b * a + bb * (1 - a), 1];
}

function luminance([r, g, b]: Rgba): number {
  const [lr, lg, lb] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

function ratio(fore: Rgba, back: Rgba): number {
  const [a, b] = [luminance(over(fore, back)), luminance(back)];
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

const mark = /^--color-(dot|logo)-|-(line|glow|ring)(-[\w-]+)?$|-outline$/;

// The backgrounds a tint is laid over, as the file's header states.
const tintedOver = ['--color-bg', '--color-bg-2', '--color-surface'];

function kinds(tokens: Map<string, Rgba>) {
  const base = tokens.get('--color-bg');
  if (!base) throw new Error('tokens.css: no --color-bg');
  const solid = new Map<string, Rgba>();
  for (const [name, c] of tokens) {
    if (/^--color-(bg|surface)/.test(name)) solid.set(name, c[3] === 1 ? c : over(c, base));
  }
  const backgrounds = new Map(solid);
  for (const [name, c] of tokens) {
    if (!name.endsWith('-tint')) continue;
    for (const under of tintedOver) {
      const b = solid.get(under);
      if (!b) throw new Error(`tokens.css: no ${under}, which a tint is laid over`);
      backgrounds.set(`${name} over ${under}`, over(c, b));
    }
  }
  const inks: [string, string][] = [];
  for (const name of tokens.keys()) {
    if (!name.endsWith('-ink')) continue;
    const fill = name.slice(0, -'-ink'.length);
    for (const on of [fill, `${fill}-hover`]) if (tokens.has(on)) inks.push([name, on]);
  }
  const text = [...tokens.keys()].filter(
    (name) =>
      !solid.has(name) &&
      !name.endsWith('-tint') &&
      !name.endsWith('-ink') &&
      !name.startsWith('--color-fill-') &&
      !mark.test(name),
  );
  return { backgrounds, inks, text };
}

// Every pair below `min`, written as `fore on back: ratio`.
function under(pairs: [string, Rgba, string, Rgba][], min: number): string[] {
  return pairs
    .map(([fn, f, bn, b]) => [`${fn} on ${bn}`, ratio(f, b)] as const)
    .filter(([, r]) => r < min)
    .map(([pair, r]) => `${pair}: ${r.toFixed(2)}`);
}

describe('the colours of tokens.css', () => {
  const tokens = colours(source);
  const { backgrounds, inks, text } = kinds(tokens);

  it('reads each kind of colour the file names', () => {
    expect(text).toEqual(
      expect.arrayContaining(['--color-text', '--color-muted', '--color-dim', '--color-accent', '--color-amber']),
    );
    expect(text).not.toContain('--color-fill-merge');
    expect([...backgrounds.keys()]).toEqual(expect.arrayContaining(['--color-bg', '--color-surface-3']));
    expect([...backgrounds.keys()].some((b) => b.startsWith('--color-accent-tint over '))).toBe(true);
    expect(inks).toEqual(
      expect.arrayContaining([
        ['--color-fill-merge-ink', '--color-fill-merge'],
        ['--color-accent-ink', '--color-accent'],
      ]),
    );
  });

  it('gives each text colour 4.5:1 against every background', () => {
    const pairs = text.flatMap((t) =>
      [...backgrounds].map(([bn, b]) => [t, tokens.get(t)!, bn, b] as [string, Rgba, string, Rgba]),
    );
    expect(under(pairs, 4.5)).toEqual([]);
  });

  it('gives each ink 4.5:1 against what it is drawn on', () => {
    const pairs = inks.map(([ink, on]) => [ink, tokens.get(ink)!, on, tokens.get(on)!] as [string, Rgba, string, Rgba]);
    expect(under(pairs, 4.5)).toEqual([]);
  });

  it('gives the numerals’ outline 3:1 against every background', () => {
    const outline = tokens.get('--color-accent-outline');
    expect(outline).toBeDefined();
    const pairs = [...backgrounds].map(
      ([bn, b]) => ['--color-accent-outline', outline!, bn, b] as [string, Rgba, string, Rgba],
    );
    expect(under(pairs, 3)).toEqual([]);
  });
});
