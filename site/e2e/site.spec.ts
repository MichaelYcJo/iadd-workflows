import { expect, test, type Page } from '@playwright/test';
import { ui } from '../src/i18n/ui';
import type { Lang } from '../src/lib/spec';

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

// How it works: its tabs, the panel each controls, and its button.
const tabs = (page: Page) => page.locator('#how [role="tab"]');
const shownPanel = (page: Page) => page.locator('#how [role="tabpanel"]:not([hidden])');
const playButton = (page: Page) => page.locator('#how .how-play');

// Brings the window into view, which hydrates the island, and waits for it.
async function showHow(page: Page) {
  await page.locator('#how .window').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => !document.querySelector('#how astro-island[ssr]'));
}

// The step's duration, shortened so a case sees the run advance. The rule
// overrides the token under reduced motion too, so a case there shows that
// the island itself does not play.
const step = 600;
async function shortSteps(page: Page) {
  await page.addStyleTag({ content: `:root { --duration-step: ${step}ms !important; }` });
}

async function selectedTab(page: Page): Promise<number> {
  return tabs(page).evaluateAll((all) => all.findIndex((t) => t.getAttribute('aria-selected') === 'true'));
}

// One commit: brings its graph into view, which hydrates the island, and
// waits for it.
const stateButtons = (page: Page) => page.locator('#commit .sbtn');
async function showCommit(page: Page) {
  await page.locator('#commit .graph').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => !document.querySelector('#commit astro-island[ssr]'));
}

// The parts of a section that the layout's script reveals as each scrolls
// into view.
const revealed = (page: Page) => page.locator('.rv');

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
    test(`nothing on ${p.path} ends past the right edge at ${width}px, with each station and each state selected in turn`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 720 });
      await page.goto(p.path);
      expect(await pastRightEdge(page)).toEqual([]);
      await showHow(page);
      const count = await tabs(page).count();
      expect(count).toBeGreaterThan(1);
      for (let k = 0; k < count; k++) {
        await tabs(page).nth(k).click();
        await expect(shownPanel(page)).toHaveAttribute('id', (await tabs(page).nth(k).getAttribute('aria-controls'))!);
        expect(await pastRightEdge(page), `station ${k + 1}`).toEqual([]);
      }
      await showCommit(page);
      const states = await stateButtons(page).count();
      expect(states).toBeGreaterThan(1);
      for (let k = 0; k < states; k++) {
        await stateButtons(page).nth(k).click();
        await expect(stateButtons(page).nth(k)).toHaveAttribute('aria-pressed', 'true');
        expect(await pastRightEdge(page), `state ${k + 1}`).toEqual([]);
      }
    });
  }

  test(`at 320px each station on ${p.path} keeps its role and its title on one line`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 720 });
    await page.goto(p.path);
    const broken = await page.locator('#how [role="tab"] :is(.role, .title)').evaluateAll((all) =>
      all
        .map((el) => {
          // A title drawn with a glyph is measured by its drawn text, not by
          // the words given to assistive technology in its place.
          const range = document.createRange();
          range.selectNodeContents(el.querySelector('[aria-hidden="true"]') ?? el);
          const lines = new Set([...range.getClientRects()].map((r) => Math.round(r.bottom))).size;
          return [el.textContent, lines] as const;
        })
        .filter(([, lines]) => lines !== 1),
    );
    expect(broken).toEqual([]);
  });

  // Where the rail is a list, the window drops its sidebar, and the run's
  // lines take the window's whole width.
  for (const width of [390, 1000]) {
    test(`at ${width}px the window on ${p.path} gives its lines its whole width`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(p.path);
      await expect(page.locator('#how .side')).toBeHidden();
      const [win, main] = await Promise.all(
        ['#how .window', '#how .window .main'].map((s) => page.locator(s).evaluate((el) => el.getBoundingClientRect().width)),
      );
      expect(main).toBeGreaterThan(win - 3);
    });
  }

  test(`the stations on ${p.path} follow the tabs pattern by keyboard`, async ({ page }) => {
    await page.goto(p.path);
    await showHow(page);
    const count = await tabs(page).count();
    const expectSelected = async (k: number) => {
      const tab = tabs(page).nth(k);
      await expect(tab).toHaveAttribute('aria-selected', 'true');
      await expect(tab).toBeFocused();
      await expect(tab).toHaveAttribute('tabindex', '0');
      await expect(page.locator('#how [role="tab"][tabindex="0"]')).toHaveCount(1);
      await expect(page.locator('#how [role="tab"][aria-selected="true"]')).toHaveCount(1);
      await expect(shownPanel(page)).toHaveAttribute('id', (await tab.getAttribute('aria-controls'))!);
    };
    // The tablist holds the tabs alone.
    expect(await page.locator('#how [role="tablist"] > *').evaluateAll((all) => all.map((el) => el.getAttribute('role')))).toEqual(
      Array(count).fill('tab'),
    );
    await tabs(page).first().focus();
    for (const [key, k] of [
      ['ArrowRight', 1],
      ['ArrowDown', 2],
      ['ArrowLeft', 1],
      ['ArrowUp', 0],
      ['ArrowLeft', count - 1],
      ['ArrowRight', 0],
      ['End', count - 1],
      ['Home', 0],
      ['End', count - 1],
    ] as const) {
      await page.keyboard.press(key);
      await expectSelected(k);
    }
    await page.keyboard.press('Tab');
    await expect(shownPanel(page)).toBeFocused();
  });

  test(`How it works on ${p.path} plays, pauses for the pointer and the focus, and the button pauses and resumes it`, async ({
    page,
  }) => {
    // Tall enough that the rail and the window stand in view together.
    await page.setViewportSize({ width: 1280, height: 1600 });
    await page.goto(p.path);
    await shortSteps(page);
    await page.mouse.move(0, 0);
    await showHow(page);
    const count = await tabs(page).count();
    await expect(playButton(page)).toHaveCount(1);
    await expect(tabs(page).nth(1)).toHaveAttribute('aria-selected', 'true', { timeout: step * 5 });

    // Out of view it rests, and in view it plays again.
    await page.evaluate(() => window.scrollTo(0, 0));
    const away = await selectedTab(page);
    await page.waitForTimeout(step * 3);
    expect(await selectedTab(page)).toBe(away);
    await page.locator('#how .window').scrollIntoViewIfNeeded();
    await expect(tabs(page).nth((away + 1) % count)).toHaveAttribute('aria-selected', 'true', { timeout: step * 5 });

    // The button pauses it, and resumes it.
    const pauseLabel = await playButton(page).textContent();
    await playButton(page).click();
    await expect(playButton(page)).not.toHaveText(pauseLabel!);
    const paused = await selectedTab(page);
    await page.waitForTimeout(step * 3);
    expect(await selectedTab(page)).toBe(paused);
    await playButton(page).click();
    await expect(playButton(page)).toHaveText(pauseLabel!);
    await expect(tabs(page).nth((paused + 1) % count)).toHaveAttribute('aria-selected', 'true', { timeout: step * 5 });

    // Focus inside the rail pauses it, and it plays again once the focus
    // leaves. The focus does not scroll, so the window stays in view and
    // only the focus can hold the station.
    await page.mouse.move(0, 0);
    await tabs(page).evaluateAll((all) =>
      (all.find((t) => t.getAttribute('aria-selected') === 'true') as HTMLElement).focus({ preventScroll: true }),
    );
    await expect(page.locator('#how [role="tab"]:focus')).toHaveCount(1);
    const focused = await selectedTab(page);
    await page.waitForTimeout(step * 3);
    expect(await selectedTab(page)).toBe(focused);
    await playButton(page).focus();
    await expect(tabs(page).nth((focused + 1) % count)).toHaveAttribute('aria-selected', 'true', { timeout: step * 5 });

    // So does focus inside the window.
    await shownPanel(page).evaluate((el) => (el as HTMLElement).focus({ preventScroll: true }));
    await expect(shownPanel(page)).toBeFocused();
    const inWindow = await selectedTab(page);
    await page.waitForTimeout(step * 3);
    expect(await selectedTab(page)).toBe(inWindow);
    await playButton(page).focus();
    await expect(tabs(page).nth((inWindow + 1) % count)).toHaveAttribute('aria-selected', 'true', { timeout: step * 5 });

    // The pointer over the window pauses it.
    await page.locator('#how .window').hover();
    const hovered = await selectedTab(page);
    await page.waitForTimeout(step * 3);
    expect(await selectedTab(page)).toBe(hovered);
  });

  test(`How it works on ${p.path} reads the reduced-motion preference again when it changes`, async ({ page }) => {
    await page.goto(p.path);
    await shortSteps(page);
    await page.mouse.move(0, 0);
    await showHow(page);
    await expect(playButton(page)).toHaveCount(1);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(playButton(page)).toHaveCount(0);
    const held = await selectedTab(page);
    await page.waitForTimeout(step * 3);
    expect(await selectedTab(page)).toBe(held);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect(playButton(page)).toHaveCount(1);
    await expect(tabs(page).nth((held + 1) % (await tabs(page).count()))).toHaveAttribute('aria-selected', 'true', {
      timeout: step * 5,
    });
  });

  test(`choosing a station on ${p.path} stops the run`, async ({ page }) => {
    await page.goto(p.path);
    await shortSteps(page);
    await showHow(page);
    const pauseLabel = await playButton(page).textContent();
    await tabs(page).nth(3).click();
    // Neither the pointer nor the focus stays in the rail, so only the
    // choice holds the station.
    await page.mouse.move(0, 0);
    await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
    await page.waitForTimeout(step * 3);
    expect(await selectedTab(page)).toBe(3);
    await expect(playButton(page)).not.toHaveText(pauseLabel!);
  });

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

  // The hero's h1 is the method's name as the specification's title writes
  // it, in English on both pages, each word's initial in the first tone and
  // the rest in the second. The final call to action's heading is the
  // outcome line in its two tones, and the lede opens with that line.
  test(`the hero on ${p.path} names the method in its h1, and the final call draws the outcome line in two tones`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const t = ui[p.lang as Lang];
    const h1 = page.locator('h1');
    await expect(h1).toHaveCount(1);
    await expect(h1).toHaveAttribute('id', 'hero-heading');
    await expect(h1).toHaveText('Independent AI-Driven Development');
    if (p.lang === 'ko') await expect(h1).toHaveAttribute('lang', 'en');
    else await expect(h1).not.toHaveAttribute('lang', /.*/);
    const initials = await h1.locator('.initial').allTextContents();
    expect(initials.join('')).toBe('IADD');
    const colour = (selector: string) => page.locator(selector).first().evaluate((el) => getComputedStyle(el).color);
    expect(await colour('#hero-heading .initial')).not.toBe(await colour('#hero-heading .rest'));
    const size = (selector: string) => page.locator(selector).evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    const weight = (selector: string) => page.locator(selector).evaluate((el) => Number(getComputedStyle(el).fontWeight));
    for (const other of ['#why-heading', '#final-heading', '#how-heading']) {
      expect(await size('#hero-heading')).toBeGreaterThanOrEqual(await size(other));
      expect(await weight('#hero-heading')).toBeGreaterThan(await weight(other));
    }
    const final = page.locator('#final-heading');
    await expect(final).toHaveText(t.headline[0] + t.headline[1]);
    await expect(final.locator('.soft')).toHaveText(t.headline[1]);
    await expect(page.locator('.hero .lede')).toHaveText(new RegExp(`^${(t.headline[0] + t.headline[1]).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
  });

  // A heading in two tones balances its lines, so at phone width none of
  // them ends on one word alone.
  test(`every two-tone heading on ${p.path} balances its lines`, async ({ page }) => {
    await page.goto(p.path);
    const headings = page.locator(':is(h1, h2, h3):has(> .soft)');
    expect(await headings.count()).toBeGreaterThan(1);
    const unbalanced = await headings.evaluateAll((all) =>
      all.filter((h) => getComputedStyle(h).textWrapStyle !== 'balance').map((h) => h.id),
    );
    expect(unbalanced).toEqual([]);
  });

  // Your part is a section of its own, directly after How it works and
  // before Why, at the weight of the other main sections. The navigation
  // links it between How it works and Why, and the FAQ's answer on what is left for the person links it in
  // place of restating it.
  test(`Your part on ${p.path} follows How it works at its weight, is linked from the navigation between How it works and Why, and from the FAQ`, async ({
    page,
  }) => {
    await page.goto(p.path);
    const t = ui[p.lang as Lang].yourPart;
    const order = await page.locator('main > section[id]').evaluateAll((all) => all.map((s) => s.id));
    expect(order.slice(order.indexOf('how'), order.indexOf('how') + 3)).toEqual(['how', 'your-part', 'why']);
    const nav = await page.locator('.nav-links a').evaluateAll((all) => all.map((a) => a.getAttribute('href')));
    const how = nav.indexOf('#how');
    expect(nav.slice(how, how + 3)).toEqual(['#how', '#your-part', '#why']);
    await expect(page.locator('.nav-links a[href="#your-part"]')).toHaveText(t.nav);
    const heading = page.locator('#your-part-heading');
    await expect(heading).toHaveText(t.heading.join(''));
    await expect(heading.locator('.soft')).toHaveText(t.heading[1]);
    const style = (selector: string) =>
      page.locator(selector).evaluate((el) => {
        const s = getComputedStyle(el);
        return [s.paddingTop, s.paddingBottom, s.fontSize];
      });
    expect(await style('#your-part')).toEqual(await style('#why'));
    expect(await style('#your-part-heading')).toEqual(await style('#why-heading'));
    const parts = page.locator('#your-part .yours li');
    await expect(parts).toHaveCount(t.body.parts.length);
    for (const [k, part] of t.body.parts.entries()) {
      await expect(parts.nth(k).locator('h3')).toHaveText(part.title);
      await expect(parts.nth(k).locator('p')).toHaveText(part.text);
    }
    await expect(page.locator('#your-part .grows')).toHaveText(`${t.body.grows.lead} ${t.body.grows.text}`);
    await expect(page.locator('#your-part .more')).toHaveAttribute(
      'href',
      p.lang === 'ko' ? /\/spec\/iadd\.ko\.md#.+$/ : /\/spec\/iadd\.md#.+$/,
    );
    await expect(page.locator('#faq a[href="#your-part"]')).toHaveCount(1);
  });

  // From the width where the navigation shows its links up to the one where
  // the hero stacks, every label of the navigation keeps to one line and
  // nothing ends past the right edge.
  for (const width of [901, 1000, 1080]) {
    test(`at ${width}px the navigation on ${p.path} keeps each label on one line`, async ({ page }) => {
      await page.setViewportSize({ width, height: 720 });
      await page.goto(p.path);
      await expect(page.locator('.nav-links')).toBeVisible();
      const broken = await page
        .locator('.nav-links a, .nav-right > a')
        .evaluateAll((all) => all.filter((a) => a.getClientRects().length > 1).map((a) => a.textContent?.trim()));
      expect(broken).toEqual([]);
      expect(await pastRightEdge(page)).toEqual([]);
    });
  }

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

  test(`each state button of One commit on ${p.path} selects its state, alone pressed, and changes the verdict line`, async ({
    page,
  }) => {
    await page.goto(p.path);
    await showCommit(page);
    const buttons = stateButtons(page);
    const verdict = page.locator('#commit .verdict');
    // The verdict line alone is announced.
    await expect(page.locator('#commit [aria-live]')).toHaveCount(1);
    await expect(verdict).toHaveAttribute('aria-live', 'polite');
    const count = await buttons.count();
    expect(count).toBe(3);
    const lines = new Set<string>();
    for (const k of [1, 2, 0]) {
      await buttons.nth(k).click();
      expect(await buttons.evaluateAll((all) => all.map((b) => b.getAttribute('aria-pressed')))).toEqual(
        [0, 1, 2].map((i) => String(i === k)),
      );
      await expect(page.locator('#commit .graph')).toHaveAttribute('data-state', ['cleared', 'lapsed', 'not'][k]);
      lines.add((await verdict.textContent()) ?? '');
    }
    expect(lines.size).toBe(3);
    // By keyboard alone.
    await buttons.nth(0).focus();
    await page.keyboard.press('Tab');
    await expect(buttons.nth(1)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(buttons.nth(1)).toHaveAttribute('aria-pressed', 'true');
  });

  // At 900px and below §3's table is labelled rows, each cell showing its
  // column's header before it.
  test(`§3's table on ${p.path} is labelled rows at 390px and 480px, and a table at 1280px`, async ({ page }) => {
    const cells = page.locator('#differs td');
    for (const width of [390, 480]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(p.path);
      await expect(page.locator('#differs thead')).toBeHidden();
      const shown = await cells.evaluateAll((all) =>
        all.map((td) => [
          getComputedStyle(td).display,
          getComputedStyle(td, '::before').content,
          td.getAttribute('data-label'),
          (td as HTMLTableCellElement).cellIndex,
        ]),
      );
      expect(shown.length).toBeGreaterThan(4);
      for (const [display, before, label, index] of shown) {
        expect(display).toBe('block');
        // The first cell names the row and stands as its heading.
        if (index !== 0) expect(before).toBe(JSON.stringify(label));
      }
    }
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(p.path);
    await expect(page.locator('#differs thead')).toBeVisible();
    expect([...new Set(await cells.evaluateAll((all) => all.map((td) => getComputedStyle(td).display)))]).toEqual(['table-cell']);
  });

  // At 900px and below each part drawn in two columns stands in one: each
  // of its pieces starts at the left edge of the one before, and below it.
  test(`at 390px each two-column part of ${p.path} stacks`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto(p.path);
    for (const parts of [
      '#how .undo > *',
      '#why .versus > *',
      '#why .pair > .ctxbox',
      '#why .reasons > li',
      '#commit .commit-head, #commit .states, #commit .graph',
      '#invariants .inv-grid > li',
      '#invariants .plist > li',
      '#products .prods > li',
      '#faq .faq > *',
    ]) {
      const boxes = await page.locator(parts).evaluateAll((all) => all.map((el) => el.getBoundingClientRect()));
      expect(boxes.length, parts).toBeGreaterThan(1);
      for (const [a, b] of boxes.slice(1).map((box, i) => [boxes[i], box])) {
        expect(Math.round(b.left), parts).toBe(Math.round(a.left));
        expect(b.top, parts).toBeGreaterThanOrEqual(a.bottom - 1);
      }
    }
  });

  test(`at 390px ${p.path} leaves out the reasons' bodies and the principles' sentences, and shows them at 1280px`, async ({
    page,
  }) => {
    const parts = ['#why .reasons .body', '#invariants .plist .first'];
    await page.setViewportSize({ width: 390, height: 900 });
    await page.goto(p.path);
    for (const part of parts) {
      expect(await page.locator(part).count()).toBeGreaterThan(1);
      for (const el of await page.locator(part).all()) await expect(el).toBeHidden();
    }
    await expect(page.locator('#why .reasons h3').first()).toBeVisible();
    await page.setViewportSize({ width: 1280, height: 900 });
    for (const part of parts) for (const el of await page.locator(part).all()) await expect(el).toBeVisible();
  });

  test(`the merge button on ${p.path} rings three times and stops`, async ({ page }) => {
    await page.goto(p.path);
    const iterations = await page
      .locator('.hero .merge .mbtn')
      .evaluate((el) => el.getAnimations().map((a) => (a.effect as KeyframeEffect).getComputedTiming().iterations));
    expect(iterations).toEqual([3]);
  });

  test(`by keyboard alone, Tab on ${p.path} reaches the skip link first, then every link and button, each with the focus outline`, async ({
    page,
  }) => {
    // Under reduced motion How it works rests, so the tab that stands in the
    // order of focus does not move while the case walks the page.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(p.path);
    const accent = await page.evaluate(() => {
      const probe = document.createElement('i');
      probe.style.color = 'var(--color-accent)';
      document.body.append(probe);
      const color = getComputedStyle(probe).color;
      probe.remove();
      return color;
    });
    await page.keyboard.press('Tab');
    await expect(page.locator('.skip-link')).toBeFocused();
    await expect(page.locator('.skip-link')).toHaveAttribute('href', '#main');
    await expect(page.locator('main#main')).toHaveCount(1);
    const outlines: string[] = [];
    for (let k = 0; k < 500; k++) {
      const outline = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el === document.body || el.dataset.tabbed) return null;
        el.dataset.tabbed = '';
        const s = getComputedStyle(el);
        return `${s.outlineStyle} ${s.outlineWidth} ${s.outlineColor}`;
      });
      if (outline === null) break;
      outlines.push(outline);
      await page.keyboard.press('Tab');
    }
    expect([...new Set(outlines)]).toEqual([`solid 2px ${accent}`]);
    // Every link, button, summary and focusable part shown on the page was
    // reached.
    const missed = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('a[href], button, summary, [tabindex]')]
        .filter((el) => el.tabIndex >= 0 && el.checkVisibility() && !('tabbed' in el.dataset))
        .map((el) => `${el.tagName.toLowerCase()} ${el.textContent?.trim().slice(0, 40)}`),
    );
    expect(missed).toEqual([]);
  });

  test(`the parts of each section on ${p.path} wait hidden below the view, and each is revealed as it scrolls into view`, async ({
    page,
  }) => {
    await page.goto(p.path);
    await expect(page.locator('html')).toHaveClass(/\bjs\b/);
    const count = await revealed(page).count();
    expect(count).toBeGreaterThan(1);
    await expect(revealed(page).last()).toHaveCSS('opacity', '0');
    for (let k = 0; k < count; k++) {
      await revealed(page).nth(k).scrollIntoViewIfNeeded();
      await expect(revealed(page).nth(k)).toHaveCSS('opacity', '1');
      await expect(revealed(page).nth(k)).toHaveCSS('transform', 'none');
    }
  });
}

test.describe('under prefers-reduced-motion: reduce', () => {
  test.use({ reducedMotion: 'reduce' });

  for (const p of pages) {
    // What enters is the hero card's parts and a panel's lines, and what is
    // revealed is each part the layout's script reveals.
    test(`${p.path} runs no animation, scrolled through, and every part that enters or is revealed stands whole`, async ({
      page,
    }) => {
      await page.goto(p.path);
      await expect(page.locator('html')).toHaveClass(/\bjs\b/);
      const whole = async () => {
        const parts = await page
          .locator('.hero .stage, #how .pane .l, .rv')
          .evaluateAll((all) => all.map((el) => `${getComputedStyle(el).opacity} ${getComputedStyle(el).transform}`));
        expect(parts.length).toBeGreaterThan(2);
        expect([...new Set(parts)]).toEqual(['1 none']);
      };
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
      await whole();
      const height = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < height; y += 600) await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
      await whole();
    });

    test(`How it works on ${p.path} does not play, draws no button, and its lines stand at once`, async ({ page }) => {
      await page.goto(p.path);
      // The token alone would stop it; this restores a duration, so only the
      // island's own reading of the preference holds the station still.
      await shortSteps(page);
      await showHow(page);
      await page.mouse.move(0, 0);
      await page.waitForTimeout(step * 3);
      expect(await selectedTab(page)).toBe(0);
      await expect(playButton(page)).toHaveCount(0);
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
      await tabs(page).nth(2).click();
      const lines = shownPanel(page).locator('.l');
      expect(await lines.count()).toBeGreaterThan(1);
      expect([...new Set(await lines.evaluateAll((all) => all.map((el) => getComputedStyle(el).opacity)))]).toEqual(['1']);
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    });
  }
});

test.describe('without script', () => {
  test.use({ javaScriptEnabled: false });

  for (const p of pages) {
    test(`How it works on ${p.path} shows the first station and its panel`, async ({ page }) => {
      await page.goto(p.path);
      await expect(tabs(page).first()).toHaveAttribute('aria-selected', 'true');
      await expect(page.locator('#how [role="tab"][aria-selected="true"]')).toHaveCount(1);
      await expect(shownPanel(page)).toHaveCount(1);
      await expect(shownPanel(page)).toHaveAttribute('id', (await tabs(page).first().getAttribute('aria-controls'))!);
      await expect(shownPanel(page).locator('.l').first()).toBeVisible();
    });

    test(`One commit on ${p.path} shows the first state`, async ({ page }) => {
      await page.goto(p.path);
      expect(
        await page.locator('#commit .sbtn').evaluateAll((all) => all.map((b) => b.getAttribute('aria-pressed'))),
      ).toEqual(['true', 'false', 'false']);
      await expect(page.locator('#commit .graph')).toHaveAttribute('data-state', 'cleared');
      await expect(page.locator('#commit .verdict b')).toBeVisible();
    });

    test(`every part of each section on ${p.path} stands shown`, async ({ page }) => {
      await page.goto(p.path);
      const opacities = await revealed(page).evaluateAll((all) => all.map((el) => getComputedStyle(el).opacity));
      expect(opacities.length).toBeGreaterThan(1);
      expect([...new Set(opacities)]).toEqual(['1']);
    });
  }
});
