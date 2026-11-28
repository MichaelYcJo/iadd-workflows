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

  test(`the language switch on ${p.path} leads to ${p.other}`, async ({ page }) => {
    await page.goto(p.path);
    await page.locator('[data-lang-switch]').click();
    await expect(page).toHaveURL(p.other);
    await expect(page.locator('html')).toHaveAttribute('lang', p.otherLang);
  });

  test(`nothing on ${p.path} ends past the right edge at 320px`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto(p.path);
    expect(await pastRightEdge(page)).toEqual([]);
  });
}
