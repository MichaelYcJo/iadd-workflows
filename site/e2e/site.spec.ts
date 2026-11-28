import { expect, test, type Page } from '@playwright/test';

const site = 'https://iadd.akmaios.com';

// `captionAt` is the step the specification's diagram puts its marker under.
const pages = [
  { path: '/', lang: 'en', other: '/ko/', otherLang: 'ko', captionAt: 'routing' },
  { path: '/ko/', lang: 'ko', other: '/', otherLang: 'en', captionAt: '라우팅' },
];

// Every element whose box ends past the viewport's right edge, leaving out
// what stands inside a `pre`, which scrolls inside itself.
async function pastRightEdge(page: Page): Promise<string[]> {
  await page.$$eval('details', (all) => all.forEach((d) => ((d as HTMLDetailsElement).open = true)));
  return page.evaluate(() => {
    const edge = document.documentElement.clientWidth;
    return [...document.body.querySelectorAll('*')]
      .filter((el) => !el.parentElement?.closest('pre'))
      .filter((el) => el.getBoundingClientRect().right > edge + 0.5)
      .map((el) => `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}.${el.className} ends at ${Math.round(el.getBoundingClientRect().right)}px`);
  });
}

for (const p of pages) {
  test(`${p.path} declares lang ${p.lang}, its canonical URL and its other language`, async ({ page }) => {
    await page.goto(p.path);
    await expect(page.locator('html')).toHaveAttribute('lang', p.lang);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${site}${p.path}`);
    await expect(page.locator(`link[rel="alternate"][hreflang="${p.otherLang}"]`)).toHaveAttribute(
      'href',
      `${site}${p.other}`,
    );
  });

  test(`the language switch on ${p.path} leads to ${p.other}`, async ({ page }) => {
    await page.goto(p.path);
    await page.locator('[data-lang-switch]').click();
    await expect(page).toHaveURL(p.other);
    await expect(page.locator('html')).toHaveAttribute('lang', p.otherLang);
  });

  for (const width of [320, 390, 480]) {
    test(`nothing on ${p.path} ends past the right edge at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 720 });
      await page.goto(p.path);
      expect(await pastRightEdge(page)).toEqual([]);
    });
  }

  // Phones held upright read the specification's tables as labelled rows;
  // from 480px the tables keep their columns.
  for (const [width, display] of [
    [390, 'block'],
    [479, 'block'],
    [480, 'table'],
  ] as const) {
    test(`the specification's tables on ${p.path} show as ${display} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 720 });
      await page.goto(p.path);
      const displays = await page.$$eval('.prose table', (all) => all.map((t) => getComputedStyle(t).display));
      expect(displays.length).toBeGreaterThan(0);
      expect([...new Set(displays)]).toEqual([display]);
    });
  }
}

// The chain scene's step duration as `tokens.css` sets it on `:root`,
// outside the reduced-motion block, in milliseconds.
async function stepMs(page: Page): Promise<number> {
  return page.evaluate(() => {
    for (const sheet of [...document.styleSheets]) {
      for (const rule of [...sheet.cssRules]) {
        if (!(rule instanceof CSSStyleRule) || rule.selectorText !== ':root') continue;
        const value = rule.style.getPropertyValue('--duration-step').trim();
        const match = /^(\d+(?:\.\d+)?)(ms|s)$/.exec(value);
        if (match) return Number(match[1]) * (match[2] === 's' ? 1000 : 1);
      }
    }
    throw new Error('no --duration-step on :root');
  });
}

// The position of the current step among the scene's steps, or -1.
async function currentStep(page: Page): Promise<number> {
  return page.$$eval('.chain-step', (steps) => steps.findIndex((s) => s.getAttribute('aria-current') === 'step'));
}

for (const p of pages) {
  test(`on ${p.path} the chain scene's caption is tied to the step ${p.captionAt} alone`, async ({ page }) => {
    await page.goto(p.path);
    const chain = page.locator('.chain');
    await chain.scrollIntoViewIfNeeded();
    await expect(chain).not.toHaveAttribute('data-state', 'static');
    const caption = chain.locator('figcaption');
    const id = await caption.getAttribute('id');
    expect(id).toBeTruthy();
    const described = chain.locator(`.chain-step[aria-describedby="${id}"]`);
    await expect(described).toHaveCount(1);
    await expect(described).toHaveText(p.captionAt);
    await expect(chain.locator('.chain-step[data-caption-at]')).toHaveText([p.captionAt]);
    // The marker is drawn for the eye, so no accessible text holds it: not
    // the figure's name, the step's text, or the step's description.
    const text = (await caption.textContent()) ?? '';
    await expect(page.getByRole('figure', { name: text, exact: true })).toHaveCount(1);
    expect(await described.ariaSnapshot()).toBe(`- listitem: ${p.captionAt}`);
    await expect(described).toHaveAccessibleDescription(text);
    // The eye still sees the marker on the step and on the caption.
    expect(await described.evaluate((el) => getComputedStyle(el, '::after').content)).toContain('▲');
    expect(await caption.evaluate((el) => getComputedStyle(el, '::before').content)).toContain('▲');
  });

  test(`on ${p.path} a timer moves the chain scene's current step, and its button pauses and resumes it`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const chain = page.locator('.chain');
    await chain.scrollIntoViewIfNeeded();
    await expect(chain).toHaveAttribute('data-state', 'playing');
    const step = await stepMs(page);
    const start = await currentStep(page);
    expect(start).toBeGreaterThanOrEqual(0);
    await expect.poll(() => currentStep(page), { timeout: step * 3 }).not.toBe(start);

    const toggle = chain.getByRole('button');
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(chain).toHaveAttribute('data-state', 'paused');
    const held = await currentStep(page);
    await page.waitForTimeout(step * 1.5);
    expect(await currentStep(page)).toBe(held);

    await toggle.click();
    await expect(chain).toHaveAttribute('data-state', 'playing');
    await expect.poll(() => currentStep(page), { timeout: step * 3 }).not.toBe(held);
  });
}

test.describe('under prefers-reduced-motion: reduce', () => {
  test.use({ reducedMotion: 'reduce' });

  for (const p of pages) {
    test(`the chain scene on ${p.path} does not move, and shows every step at rest`, async ({ page }) => {
      await page.goto(p.path);
      const chain = page.locator('.chain');
      await chain.scrollIntoViewIfNeeded();
      await expect(chain).not.toHaveAttribute('data-state', 'static');
      const step = await stepMs(page);
      const before = await currentStep(page);
      await page.waitForTimeout(step * 2);
      expect(await currentStep(page)).toBe(before);
      expect(before).toBe(-1);
      await expect(chain).toHaveAttribute('data-state', 'rest');
      await expect(chain.getByRole('button')).toHaveCount(0);
      for (const s of await chain.locator('.chain-step').all()) await expect(s).toBeVisible();
    });
  }
});
