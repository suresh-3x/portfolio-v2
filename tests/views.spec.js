import { test, expect } from '@playwright/test';

const PAGES = ['/', '/about', '/projects', '/projects/revamp-engine', '/experience', '/stack', '/notes', '/notes/zero-fault-wallet'];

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
    ['About', '/about', /^About$/],
    ['Projects', '/projects', /^Projects$/],
    ['About', '/about', /^About$/],
    ['Experience', '/experience', /^Experience$/],
    ['Stack', '/stack', /^Stack$/],
    ['Notes', '/notes', /^Notes$/],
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

test('homepage walks through three systems, each with a figure, numbers and design rules, plus three smaller builds', async ({ page }) => {
  await page.goto('/');
  const systems = page.locator('#work .sys');
  await expect(systems).toHaveCount(3);
  await expect(page.locator('#work .sys figure .flow')).toHaveCount(3);
  for (let i = 0; i < 3; i += 1) {
    await expect(systems.nth(i).locator('figcaption')).toContainText(`Fig. ${i + 1}`);
    expect(await systems.nth(i).locator('.sys__nums > div').count()).toBeGreaterThanOrEqual(3);
    expect(await systems.nth(i).locator('.sys__rules li').count()).toBeGreaterThanOrEqual(3);
  }
  await expect(page.locator('#work .sys-card')).toHaveCount(3);
});

test('diagrams show what happens off the main path', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#work .flow__branch')).toHaveCount(5);
  await expect(page.locator('#work').getByText('Dead letter exchange')).toBeVisible();
});

test('nothing on the site animates on its own', async ({ page }) => {
  for (const path of ['/', '/projects/revamp-engine', '/notes/zero-fault-wallet']) {
    await page.goto(path);
    await page.waitForTimeout(600);
    const running = await page.evaluate(() => document.getAnimations().filter((a) => a.playState === 'running').length);
    expect(running, path).toBe(0);
  }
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
