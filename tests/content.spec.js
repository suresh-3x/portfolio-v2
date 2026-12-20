import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { render, unlisted } from '../scripts/gen-pages-config.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (name) => JSON.parse(fs.readFileSync(path.join(root, 'content', `${name}.json`), 'utf8'));

test.describe('Content is editable outside the code', () => {
  test('the editing forms cover every content file and every key in them', () => {
    expect(unlisted()).toEqual({ missing: [], stale: [] });
    // .pages.yml is generated from the content files: if this fails, run `npm run cms:config`
    expect(fs.readFileSync(path.join(root, '.pages.yml'), 'utf8')).toBe(render());
  });

  test('no page copy is left in the components: the homepage shows what the content files say', async ({ page }) => {
    const home = read('home');
    const profile = read('profile');
    const journey = read('journey');
    const systems = read('systems');
    await page.goto('/');

    await expect(page.locator('.hero-name')).toHaveText(profile.name);
    await expect(page.locator('.hero-status')).toContainText(home.hero.status);
    await expect(page.locator('.hero-lead')).toContainText(profile.tagline);
    await expect(page.locator('.hero-now .stat__value')).toHaveText(home.hero.now.stats.map((s) => s.value));
    await expect(page.locator('.hero-scale .stat__label')).toHaveText(home.hero.largest.stats.map((s) => s.label));
    await expect(page.locator('.journey__title')).toHaveText(journey.steps.map((s) => s.title));
    await expect(page.locator('.sys__title')).toHaveText(systems.systems.map((s) => s.title));
    await expect(page.locator('.sec-head__title')).toHaveText(
      ['systems', 'principles', 'experience', 'stack', 'notes'].map((k) => home[k].title),
    );
    await expect(page.locator('.contact__title')).toHaveText(home.contact.title);
  });

  test('subpages take their headings, case studies and notes from the content files', async ({ page }) => {
    const pages = read('pages');
    const { projects } = read('projects');
    const { notes } = read('notes');
    for (const [url, key] of [['/projects', 'projects'], ['/experience', 'experience'], ['/stack', 'stack'], ['/notes', 'notes'], ['/about', 'about']]) {
      await page.goto(url);
      await expect(page.locator('h1'), url).toHaveText(pages[key].title);
    }
    await page.goto(`/projects/${projects[0].slug}`);
    await expect(page.locator('h1')).toHaveText(projects[0].title);
    await expect(page.locator('main')).toContainText(projects[0].key_metrics[0].value);
    await page.goto(`/notes/${notes[0].slug}`);
    await expect(page.locator('h1')).toHaveText(notes[0].title);
    await expect(page.locator('main')).toContainText(notes[0].sections[0].paragraphs[0].slice(0, 60));
  });
});
