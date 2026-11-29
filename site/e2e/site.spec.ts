import { expect, test, type Page } from '@playwright/test';

const site = 'https://iadd.akmaios.com';

const pages = [
  { path: '/', lang: 'en', other: '/ko/', otherLang: 'ko' },
  { path: '/ko/', lang: 'ko', other: '/', otherLang: 'en' },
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

  test(`the language switch on ${p.path} leads to ${p.other}, and marks ${p.path} as current`, async ({ page }) => {
    await page.goto(p.path);
    await expect(page.locator('.lang [aria-current="page"]')).toHaveAttribute('href', p.path);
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

  test(`no request from ${p.path} leaves the site's origin`, async ({ page, baseURL }) => {
    const origin = new URL(baseURL!).origin;
    const elsewhere: string[] = [];
    page.on('request', (request) => {
      const url = new URL(request.url());
      if (url.protocol !== 'data:' && url.origin !== origin) elsewhere.push(request.url());
    });
    await page.goto(p.path, { waitUntil: 'networkidle' });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.evaluate(() => document.fonts.ready.then(() => document.fonts.size));
    await page.waitForLoadState('networkidle');
    // The page draws text in each of its three families, so each was
    // requested, and none of them from elsewhere.
    const fonts = await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family));
    expect([...new Set(fonts)].sort()).toEqual(
      expect.arrayContaining(['Geist Mono Variable', 'Geist Variable', 'Pretendard Variable']),
    );
    expect(elsewhere).toEqual([]);
  });

  // At phone width the hero's card keeps its title, its sessions in one row,
  // its checks and its merge row, and leaves out its row for the outset.
  test(`the hero's card on ${p.path} is shortened at 390px and whole at 1280px`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 720 });
    await page.goto(p.path);
    const card = page.locator('.hero .pr');
    await expect(page.getByRole('img', { name: await card.getAttribute('aria-label') ?? '' })).toHaveCount(1);
    for (const part of ['.pr-title', '.checks', '.merge .mbtn', '.merge .mine']) await expect(card.locator(part)).toBeVisible();
    const sessions = card.locator('.chain li');
    await expect(sessions).toHaveCount(4);
    const tops = await sessions.evaluateAll((all) => all.map((li) => Math.round(li.getBoundingClientRect().top)));
    expect(new Set(tops).size).toBe(1);
    await expect(card.locator('.seg-outset')).toBeHidden();
    await expect(card.locator('.pr-sub')).toBeHidden();
    await expect(page.locator('.hero .stats')).toBeHidden();

    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(card.locator('.seg-outset')).toBeVisible();
    await expect(page.locator('.hero .stats')).toBeVisible();
  });

  test(`the merge button on ${p.path} rings three times and stops`, async ({ page }) => {
    await page.goto(p.path);
    const iterations = await page
      .locator('.merge .mbtn')
      .evaluate((el) => el.getAnimations().map((a) => (a.effect as KeyframeEffect).getComputedTiming().iterations));
    expect(iterations).toEqual([3]);
  });
}

test.describe('under prefers-reduced-motion: reduce', () => {
  test.use({ reducedMotion: 'reduce' });

  for (const p of pages) {
    test(`the hero on ${p.path} runs no animation, and its card stands whole`, async ({ page }) => {
      await page.goto(p.path);
      const running = await page.evaluate(() => document.getAnimations().length);
      expect(running).toBe(0);
      const opacities = await page.locator('.hero .stage').evaluateAll((all) => all.map((el) => getComputedStyle(el).opacity));
      expect(opacities.length).toBeGreaterThan(0);
      expect([...new Set(opacities)]).toEqual(['1']);
    });
  }
});
