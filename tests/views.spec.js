import { test, expect } from '@playwright/test';

const PAGES = ['/', '/about', '/projects', '/projects/revamp-engine', '/experience', '/stack', '/notes', '/notes/wallet-engine'];

test('theme follows the OS setting until the visitor picks one', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('theme toggle flips colors and persists', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect(page.getByRole('button', { name: 'Switch to dark theme' })).toBeVisible();
});

test('old ?view=paper links open light mode', async ({ page }) => {
  await page.goto('/?view=paper');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('command palette opens and switches theme', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await page.keyboard.press('Meta+k');
  const dialog = page.getByRole('dialog', { name: 'Command palette' });
  await expect(dialog).toBeVisible();
  await page.getByPlaceholder('Type a command or search...').fill('light');
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('key content + metrics present in both themes', async ({ page }) => {
  for (const t of ['dark', 'light']) {
    await page.emulateMedia({ colorScheme: t });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Suresh Bhandari' })).toBeVisible();
    await expect(page.getByText('Revamp Engine').first()).toBeVisible();
    await expect(page.getByText('T-Systems', { exact: false }).first()).toBeVisible();
    await expect(page.getByText('10K', { exact: false }).first()).toBeVisible();
    await expect(page.getByText('5M+', { exact: false }).first()).toBeVisible();
  }
});

test('no em or en dashes in rendered text on any page', async ({ page }) => {
  for (const path of PAGES) {
    await page.goto(path);
    const text = await page.locator('#main').innerText();
    expect(text, path).not.toMatch(/[–—]/);
  }
});

test('no page scrolls sideways on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  for (const path of PAGES) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test('navbar links open the detailed pages from the homepage and from subpages', async ({ page }) => {
  await page.goto('/');
  const nav = page.locator('.site-nav__links');
  const steps = [
    ['About', '/about', /About me\./],
    ['Projects', '/projects', /Things I've built and run\./],
    ['About', '/about', /About me\./],
    ['Experience', '/experience', /Five years of owning production\./],
    ['Stack', '/stack', /Tools I'd defend in an interview\./],
    ['Notes', '/notes', /Engineering notes\./],
  ];
  for (const [name, href, heading] of steps) {
    const link = nav.getByRole('link', { name, exact: true });
    await expect(link).toHaveAttribute('href', href);
    await link.click();
    await expect(page).toHaveURL(new RegExp(`${href}$`));
    await expect(page.locator('h1')).toHaveText(heading);
  }
});

test('homepage sections link to their detailed pages in both themes', async ({ page }) => {
  for (const t of ['dark', 'light']) {
    await page.emulateMedia({ colorScheme: t });
    await page.goto('/');
    await expect(page.locator('#home a[href="/about"]')).toBeVisible();
    await expect(page.locator('#work a[href="/projects"]')).toBeVisible();
    await expect(page.locator('#experience a[href="/experience"]')).toBeVisible();
    await expect(page.locator('#stack a[href="/stack"]')).toBeVisible();
    await expect(page.locator('#notes a[href="/notes"]')).toBeVisible();
  }
});

test('homepage walks through three systems, each with a diagram, plus three smaller builds', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#work .sys')).toHaveCount(3);
  await expect(page.locator('#work .sys .flow')).toHaveCount(3);
  await expect(page.locator('#work .sys-card')).toHaveCount(3);
});

test('the story runs from age 13 to now', async ({ page }) => {
  await page.goto('/');
  const steps = page.locator('#home .journey__step');
  await expect(steps).toHaveCount(5);
  await expect(steps.first()).toContainText('Age 13');
  await expect(steps.last()).toContainText('Now');
});

test('phone menu covers the screen and navigates', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: /menu/i }).first().click();
  const overlay = page.locator('.site-nav__overlay');
  await expect(overlay).toBeVisible();
  const box = await overlay.boundingBox();
  expect(box.height).toBeGreaterThanOrEqual(844);
  await overlay.getByRole('link', { name: 'Projects', exact: true }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(overlay).toBeHidden();
});

test('the name spans the full width of the grid at every size', async ({ page }) => {
  for (const width of [1440, 820, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    const fit = await page.evaluate(() => {
      const name = document.querySelector('.hero-name');
      const range = document.createRange();
      range.selectNodeContents(name);
      return range.getBoundingClientRect().width / document.querySelector('.hero-top').getBoundingClientRect().width;
    });
    expect(fit, `width ${width}`).toBeGreaterThan(0.97);
    expect(fit, `width ${width}`).toBeLessThan(1.02);
  }
});

test('the story line is the only thing that moves on its own', async ({ page }) => {
  await page.goto('/');
  await page.waitForTimeout(700);
  const running = await page.evaluate(() =>
    document.getAnimations().filter((a) => a.playState === 'running').map((a) => a.animationName));
  expect(running.sort()).toEqual(['journey-land', 'journey-run']);
});

test('cards are kept for proof only: hero numbers and systems on the homepage, none on the text pages', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.cell')).toHaveCount(8);
  await expect(page.locator('.hero-proof .cell')).toHaveCount(2);
  await expect(page.locator('#work .cell')).toHaveCount(6);
  for (const path of ['/about', '/experience', '/stack', '/notes', '/notes/queue-is-the-spine']) {
    await page.goto(path);
    await expect(page.locator('.cell'), path).toHaveCount(0);
  }
});

test('notes are listed newest first on the homepage and on the notes page', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#notes .note-row')).toHaveCount(4);
  await page.goto('/notes');
  const rows = page.locator('.note-row');
  await expect(rows).toHaveCount(5);
  const dates = await rows.locator('.note-row__meta').allInnerTexts();
  const stamps = dates.map((d) => Date.parse(`1 ${d.split(',')[0]}`));
  expect(stamps.every((t) => !Number.isNaN(t))).toBe(true);
  expect([...stamps].sort((a, b) => b - a)).toEqual(stamps);
  await rows.first().locator('a').click();
  await expect(page).toHaveURL(/\/notes\/.+/);
  await expect(page.locator('h1')).toHaveCount(1);
});

// ---------- Evenness: flat background, equal cards, one set of column lines ----------

test('the page background is flat: no gradient anywhere except the light on the story line', async ({ page }) => {
  for (const path of ['/', '/about', '/projects', '/projects/revamp-engine', '/notes/queue-is-the-spine']) {
    await page.goto(path);
    const gradients = await page.evaluate(() => {
      const found = [];
      for (const el of document.querySelectorAll('body, body *')) {
        for (const pseudo of [null, '::before', '::after']) {
          const style = getComputedStyle(el, pseudo);
          if (pseudo && style.content === 'none') continue;
          if (style.backgroundImage.includes('gradient')) found.push(`${el.className || el.tagName}${pseudo || ''}`);
        }
      }
      return found;
    });
    expect(gradients.filter((g) => g !== 'journey__light'), path).toEqual([]);
  }
});

const boxes = (page, selector) =>
  page.locator(selector).evaluateAll((els) => els.map((el) => {
    const r = el.getBoundingClientRect();
    return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) };
  }));
const spread = (values) => Math.max(...values) - Math.min(...values);

test('cards that sit together are the same size and their numbers line up', async ({ page }) => {
  for (const width of [1440, 1024, 820]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);

    for (const selector of ['.hero-proof .cell', '.sys', '.sys-card', '.principle']) {
      const set = await boxes(page, selector);
      expect(set.length, `${selector} at ${width}`).toBeGreaterThan(1);
      expect(spread(set.map((b) => b.w)), `${selector} widths at ${width}`).toBeLessThanOrEqual(1);
      if (selector !== '.principle' || width >= 1024) {
        expect(spread(set.map((b) => b.h)), `${selector} heights at ${width}`).toBeLessThanOrEqual(1);
      }
    }

    // three numbers in every proof card and system card, in the same three columns
    const cards = await page.locator('.hero-proof .cell, .sys').evaluateAll((els) => els.map((el) => {
      const left = el.querySelector('.stats').getBoundingClientRect().left;
      const values = [...el.querySelectorAll('.stat__value')];
      return {
        cols: values.map((v) => Math.round(v.getBoundingClientRect().left - left)),
        top: values.map((v) => Math.round(v.getBoundingClientRect().top - el.getBoundingClientRect().top)),
        clipped: values.some((v) => v.scrollWidth > v.clientWidth + 1),
      };
    }));
    for (const group of [cards.slice(0, 2), cards.slice(2)]) {
      for (const card of group) {
        expect(card.cols.length, `numbers per card at ${width}`).toBe(3);
        expect(card.clipped, `a number is cut off at ${width}`).toBe(false);
        expect(spread(card.top), `numbers on one line at ${width}`).toBeLessThanOrEqual(1);
        expect(card.cols, `number columns at ${width}`).toEqual(group[0].cols);
        expect(card.top[0], `number row at ${width}`).toBe(group[0].top[0]);
      }
    }

    // every pipeline stage is the same box, with a name and a note
    const nodes = await boxes(page, '.sys .flow__node');
    expect(spread(nodes.map((b) => b.h)), `pipeline box heights at ${width}`).toBeLessThanOrEqual(1);
    const notes = await page.locator('.sys .flow__note').allInnerTexts();
    expect(notes.length).toBe(nodes.length);
    expect(notes.every((n) => n.trim().length > 0)).toBe(true);
  }
});

test('columns share the same lines down the homepage', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const lines = await page.evaluate(() => {
    const left = (sel) => Math.round(document.querySelector(sel).getBoundingClientRect().left);
    const inner = (sel) => {
      const el = document.querySelector(sel);
      return Math.round(el.getBoundingClientRect().left + parseFloat(getComputedStyle(el).paddingLeft));
    };
    return {
      // where the right half starts
      half: [
        inner('.hero-proof .cell:nth-child(2)'),
        inner('.hero-meta dl:nth-child(2)'),
        left('.hero-actions'),
        left('.sys__head .stats'),
        left('.principle:nth-child(3)'),
        left('.stack-card:nth-child(2)'),
        left('.contact__links'),
      ],
      // where the second of four columns starts
      quarter: [left('.principle:nth-child(2)'), left('.xp-role > :nth-child(2)')],
      // everything ends on the same right edge
      right: ['.hero-name', '.hero-proof', '.systems', '.principles', '.xp-list', '.stack-grid', '.note-rows', '.contact']
        .map((sel) => Math.round(document.querySelector(sel).getBoundingClientRect().right)),
    };
  });
  expect(spread(lines.half), `half line ${lines.half}`).toBeLessThanOrEqual(1);
  expect(spread(lines.quarter), `quarter line ${lines.quarter}`).toBeLessThanOrEqual(1);
  // the name is optically nudged, so it may overshoot the edge by a couple of pixels
  expect(spread(lines.right), `right edge ${lines.right}`).toBeLessThanOrEqual(3);
});

test('section headings all have the same shape: title, one line under it, links on the title line', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const heads = await page.locator('.sec-head').evaluateAll((els) => els.map((el) => {
    const title = el.querySelector('.sec-head__title').getBoundingClientRect();
    const actions = el.querySelector('.sec-head__actions')?.getBoundingClientRect();
    return {
      sub: Boolean(el.querySelector('.sec-head__sub')?.textContent.trim()),
      // the links' own line box is shorter than the title's, so compare its middle
      onTitleLine: Boolean(actions) && (actions.top + actions.bottom) / 2 > title.top && (actions.top + actions.bottom) / 2 < title.bottom,
    };
  }));
  expect(heads.length).toBe(5);
  for (const head of heads) expect(head).toEqual({ sub: true, onTitleLine: true });
});

for (const width of [390, 320]) test(`on a ${width}px phone, stacked cards keep three equal number columns and equal pipeline rows`, async ({ page }) => {
  await page.setViewportSize({ width, height: 844 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const cards = await page.locator('.hero-proof .cell, .sys').evaluateAll((els) => els.map((el) => {
    const values = [...el.querySelectorAll('.stat__value')];
    const cells = [...el.querySelectorAll('.stats > div')].map((d) => d.getBoundingClientRect());
    return {
      width: Math.round(el.getBoundingClientRect().width),
      colWidths: cells.map((c) => Math.round(c.width)),
      tops: values.map((v) => Math.round(v.getBoundingClientRect().top)),
      clipped: values.some((v) => v.scrollWidth > v.clientWidth + 1),
    };
  }));
  expect(cards.length).toBe(5);
  expect(spread(cards.map((c) => c.width))).toBeLessThanOrEqual(1);
  for (const card of cards) {
    expect(card.colWidths.length).toBe(3);
    expect(spread(card.colWidths)).toBeLessThanOrEqual(1);
    expect(spread(card.tops)).toBeLessThanOrEqual(1);
    expect(card.clipped).toBe(false);
  }
  for (const selector of ['.hero-proof .cell', '.sys-card']) {
    const set = await boxes(page, selector);
    expect(spread(set.map((b) => b.h)), `${selector} heights`).toBeLessThanOrEqual(1);
  }
  const nodes = await boxes(page, '.sys .flow__node');
  expect(spread(nodes.map((b) => b.w))).toBeLessThanOrEqual(1);
  expect(spread(nodes.map((b) => b.h))).toBeLessThanOrEqual(1);
  const noteLefts = await page.locator('.sys .flow__note').evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().left)));
  expect(spread(noteLefts)).toBeLessThanOrEqual(1);
});

test('the projects page is one even grid: an even number of equal cards', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/projects');
  const cards = await boxes(page, '.pj-card');
  expect(cards.length).toBeGreaterThan(0);
  expect(cards.length % 2, 'an odd count leaves one card alone on the last row').toBe(0);
  expect(spread(cards.map((b) => b.w))).toBeLessThanOrEqual(1);
  expect(spread(cards.map((b) => b.h))).toBeLessThanOrEqual(1);
});

// ---------- Motion: nothing that makes the page work while it sits still ----------

test('animations only move transform and opacity, so they run off the main thread', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.waitForTimeout(700);
  const props = await page.evaluate(() => {
    const ignore = new Set(['offset', 'computedOffset', 'easing', 'composite']);
    const running = document.getAnimations().filter((a) => a.playState === 'running');
    return [...new Set(running.flatMap((a) => a.effect.getKeyframes().flatMap((k) => Object.keys(k))).filter((k) => !ignore.has(k)))].sort();
  });
  expect(props).toEqual(['opacity', 'transform']);
});

test('a page at rest costs nothing: no script and no restyling between frames', async ({ page }) => {
  for (const path of ['/', '/projects']) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1200);
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Performance.enable');
    const read = async () => Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]));
    const before = await read();
    await page.waitForTimeout(2500);
    const after = await read();
    // the story line keeps animating during this window; it must not touch the main thread
    expect(after.RecalcStyleCount - before.RecalcStyleCount, `${path} restyles while idle`).toBeLessThanOrEqual(2);
    expect(after.LayoutCount - before.LayoutCount, `${path} layouts while idle`).toBeLessThanOrEqual(1);
    expect((after.ScriptDuration - before.ScriptDuration) * 1000, `${path} script ms while idle`).toBeLessThan(20);
    await cdp.detach();
  }
});

test('scrolling is native: no scroll library, and section links still land under the header', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  expect(await page.evaluate(() => document.documentElement.className)).not.toContain('lenis');
  await page.goto('/#principles');
  await expect.poll(async () => page.evaluate(() => {
    const top = document.querySelector('#principles').getBoundingClientRect().top;
    const nav = document.querySelector('.site-nav').getBoundingClientRect().bottom;
    return Math.round(top - nav);
  }), { timeout: 5000 }).toBe(16);
  await page.locator('.site-footer__top').click();
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 5000 }).toBe(0);
});

test('project screenshots load as light WebP copies, with the PNG kept for the full-size view', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/projects');
  const first = page.locator('.pj-card img').first();
  await expect.poll(() => first.evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
  expect(await first.evaluate((img) => img.currentSrc)).toMatch(/\.webp$/);
  expect(await first.evaluate((img) => img.naturalWidth)).toBeLessThanOrEqual(1440);

  await page.goto('/projects/revamp-engine');
  const shot = page.locator('.shot img').first();
  await expect.poll(() => shot.evaluate((img) => img.complete && img.naturalWidth > 0)).toBe(true);
  expect(await shot.evaluate((img) => img.currentSrc)).toMatch(/\.webp$/);
  await page.getByRole('button', { name: 'Open the screenshot full size' }).click();
  await expect(page.locator('.lightbox-img')).toHaveAttribute('src', /\.png$/);
});
