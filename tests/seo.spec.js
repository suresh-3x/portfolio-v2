import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.resolve(__dirname, '../public');
const distDir = path.resolve(__dirname, '../dist');
// Slugs come from the content files, so these tests follow whatever is published.
const readContent = (name) => JSON.parse(fs.readFileSync(path.resolve(__dirname, `../content/${name}.json`), 'utf8'));
const projectList = readContent('projects').projects;
const projectSlugs = projectList.map((p) => p.slug);
const noteList = readContent('notes').notes;

test.describe('SEO and Meta Verification', () => {
  test('has accurate title and meta description within recommended length', async ({ page }) => {
    await page.goto('/');

    // Title verification
    await expect(page).toHaveTitle('Suresh Bhandari | Backend & AI Engineer');

    // Meta description verification
    const description = await page.locator('meta[name="description"]').getAttribute('content');
    expect(description).toBeTruthy();
    expect(description?.length).toBeLessThanOrEqual(160);
    expect(description).toContain('Backend and AI');
    expect(description).toContain('FastAPI');
  });

  test('the hidden home page text is written from the content: descriptions, project list, no-script fallback', () => {
    const html = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
    const profile = readContent('profile');

    // one description in all three places, and it is the one in the content
    const descriptions = [...html.matchAll(/<meta\s+(?:name|property)="(?:description|og:description|twitter:description)"\s+content="([^"]*)"/g)].map((m) => m[1]);
    expect(descriptions).toHaveLength(3);
    for (const d of descriptions) expect(d).toBe(profile.seo.description);

    // the structured data lists exactly the published projects
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
    const list = graph.find((n) => n['@type'] === 'ItemList');
    expect(list.itemListElement.map((e) => e.item.name)).toEqual(projectList.map((p) => p.title));
    expect(graph.find((n) => n['@type'] === 'Person').description).toBe(profile.seo.description);

    // the no-script fallback links every project and note, and nothing else is named as a project
    const fallback = html.match(/<noscript>([\s\S]*?)<\/noscript>/)[1];
    for (const p of projectList) expect(fallback).toContain(`href="/projects/${p.slug}"`);
    for (const n of noteList) expect(fallback).toContain(`href="/notes/${n.slug}"`);
    expect(fallback.match(/href="\/projects\//g)).toHaveLength(projectList.length);
  });

  test('has canonical url and robots directive', async ({ page }) => {
    await page.goto('/');

    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBe('https://sureshbhandari.com/');

    const robots = await page.locator('meta[name="robots"]').getAttribute('content');
    expect(robots).toContain('index');
    expect(robots).toContain('follow');
  });

  test('has complete Open Graph metadata', async ({ page }) => {
    await page.goto('/');

    const ogTitle = await page.locator('meta[property="og:title"]').getAttribute('content');
    const ogDesc = await page.locator('meta[property="og:description"]').getAttribute('content');
    const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
    const ogUrl = await page.locator('meta[property="og:url"]').getAttribute('content');
    const ogType = await page.locator('meta[property="og:type"]').getAttribute('content');

    expect(ogTitle).toContain('Suresh Bhandari');
    expect(ogDesc).toBeTruthy();
    expect(ogImage).toBe('https://sureshbhandari.com/og-image.png');
    expect(ogUrl).toBe('https://sureshbhandari.com/');
    expect(ogType).toBe('profile');
  });

  test('has Twitter card metadata', async ({ page }) => {
    await page.goto('/');

    const twCard = await page.locator('meta[name="twitter:card"]').getAttribute('content');
    const twTitle = await page.locator('meta[name="twitter:title"]').getAttribute('content');
    const twImage = await page.locator('meta[name="twitter:image"]').getAttribute('content');

    expect(twCard).toBe('summary_large_image');
    expect(twTitle).toContain('Suresh Bhandari');
    expect(twImage).toBe('https://sureshbhandari.com/og-image.png');
  });

  test('has valid Schema.org JSON-LD structured data', async ({ page }) => {
    await page.goto('/');

    const jsonLdScripts = await page.locator('script[type="application/ld+json"]').all();
    expect(jsonLdScripts.length).toBeGreaterThanOrEqual(1);

    let foundPerson = false;
    let foundWebSite = false;

    for (const script of jsonLdScripts) {
      const text = await script.textContent();
      if (!text) continue;
      const data = JSON.parse(text);

      if (data['@graph']) {
        for (const item of data['@graph']) {
          if (item['@type'] === 'Person') foundPerson = true;
          if (item['@type'] === 'WebSite') foundWebSite = true;
        }
      } else if (data['@type'] === 'Person') {
        foundPerson = true;
      }
    }

    expect(foundPerson).toBe(true);
    expect(foundWebSite).toBe(true);
  });

  test('has exactly one h1 heading', async ({ page }) => {
    for (const v of ['terminal', 'paper']) {
      await page.goto(`/?view=${v}`);
      const h1Count = await page.locator('h1').count();
      expect(h1Count).toBe(1);
    }
  });

  test('all project images have alt attributes', async ({ page }) => {
    for (const v of ['terminal', 'paper']) {
      await page.goto(`/?view=${v}`);
      // Read every alt in one pass: logo images can swap to a monogram while we iterate.
      const alts = await page.locator('img').evaluateAll((imgs) => imgs.map((img) => img.getAttribute('alt')));
      for (const alt of alts) {
        expect(alt).toBeTruthy();
        expect(alt?.trim().length).toBeGreaterThan(0);
      }
    }
  });

  test('static assets exist in public folder, and the build writes the sitemap', () => {
    expect(fs.existsSync(path.join(distDir, 'sitemap.xml')), 'Expected sitemap.xml to be generated in dist/').toBe(true);
    const requiredFiles = [
      'robots.txt',
      'site.webmanifest',
      'og-image.png',
      'apple-touch-icon.png',
    ];

    for (const file of requiredFiles) {
      const filePath = path.join(publicDir, file);
      expect(fs.existsSync(filePath), `Expected ${file} to exist in public/`).toBe(true);
    }
  });

  test('projects catalog page (/projects) has valid SEO and single h1', async ({ page }) => {
    await page.goto('/projects');

    await expect(page).toHaveTitle(/^Projects \| Suresh Bhandari/);

    const desc = await page.locator('meta[name="description"]').getAttribute('content');
    expect(desc).toBeTruthy();
    expect(desc?.length).toBeLessThanOrEqual(160);

    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBe('https://sureshbhandari.com/projects');

    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1);

    // Verify project cards are listed
    for (const p of projectList) {
      await expect(page.locator('.pj-card__title', { hasText: p.title }).first()).toBeVisible();
    }
    await expect(page.locator('.pj-card')).toHaveCount(projectList.length);
  });

  test('project detail page (/projects/revamp-engine) has valid SEO, structured data, and single h1', async ({ page }) => {
    await page.goto('/projects/revamp-engine');

    await expect(page).toHaveTitle(/Revamp Engine/);

    const desc = await page.locator('meta[name="description"]').getAttribute('content');
    expect(desc).toBeTruthy();
    expect(desc?.length).toBeLessThanOrEqual(160);
    expect(desc).toContain('Revamp Engine');

    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBe('https://sureshbhandari.com/projects/revamp-engine');

    const ogType = await page.locator('meta[property="og:type"]').getAttribute('content');
    expect(ogType).toBe('article');

    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1);
    await expect(page.locator('h1')).toHaveText('Revamp Engine');

    // Verify detail sections exist
    await expect(page.getByRole('heading', { name: 'Architecture and data flow' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'The problem' })).toBeVisible();

    // Verify all images on page have alt
    const images = await page.locator('img').all();
    for (const img of images) {
      const alt = await img.getAttribute('alt');
      expect(alt).toBeTruthy();
      expect(alt?.trim().length).toBeGreaterThan(0);
    }
  });

  test('every project detail page renders with its own canonical and a single h1', async ({ page }) => {
    for (const p of projectList) {
      await page.goto(`/projects/${p.slug}`);

      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toBe(`https://sureshbhandari.com/projects/${p.slug}`);

      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveText(p.title);
    }
  });

  test('dedicated subpages (/experience, /about, /stack, /notes) have valid SEO and single h1', async ({ page }) => {
    const subpages = [
      { path: '/experience', titleMatch: /Experience/ },
      { path: '/about', titleMatch: /About/ },
      { path: '/stack', titleMatch: /Technical Stack/ },
      { path: '/notes', titleMatch: /Engineering Notes/ },
    ];

    for (const sp of subpages) {
      await page.goto(sp.path);
      await expect(page).toHaveTitle(sp.titleMatch);

      const desc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(desc).toBeTruthy();
      expect(desc?.length).toBeLessThanOrEqual(160);

      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toBe(`https://sureshbhandari.com${sp.path}`);

      const h1Count = await page.locator('h1').count();
      expect(h1Count).toBe(1);
    }
  });

  test('engineering note detail page (/notes/queue-is-the-spine) has valid SEO and content', async ({ page }) => {
    await page.goto('/notes/queue-is-the-spine');

    await expect(page).toHaveTitle(/The queue is the spine/);

    const desc = await page.locator('meta[name="description"]').getAttribute('content');
    expect(desc).toBeTruthy();
    expect(desc?.length).toBeLessThanOrEqual(160);

    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBe('https://sureshbhandari.com/notes/queue-is-the-spine');

    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1);

    const note = noteList.find((n) => n.slug === 'queue-is-the-spine');
    await expect(page.getByText(note.sections[1].heading).first()).toBeVisible();
  });

  test('every engineering note renders a detail page with valid SEO, single h1, and takeaways', async ({ page }) => {
    const slugs = noteList.map((n) => n.slug);
    expect(slugs.length).toBeGreaterThan(0);

    for (const slug of slugs) {
      await page.goto(`/notes/${slug}`);

      const h1Count = await page.locator('h1').count();
      expect(h1Count).toBe(1);

      const desc = await page.locator('meta[name="description"]').getAttribute('content');
      expect(desc).toBeTruthy();
      expect(desc?.length).toBeLessThanOrEqual(160);

      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical).toBe(`https://sureshbhandari.com/notes/${slug}`);

      await expect(page.getByRole('heading', { name: 'Key takeaways' })).toBeVisible();
    }
  });

  test('sitemap.xml is generated from the content and lists every page', () => {
    const sitemapContent = fs.readFileSync(path.join(distDir, 'sitemap.xml'), 'utf8');
    const expectedUrls = [
      'https://sureshbhandari.com/',
      ...['projects', 'experience', 'about', 'stack', 'notes'].map((p) => `https://sureshbhandari.com/${p}`),
      ...projectSlugs.map((slug) => `https://sureshbhandari.com/projects/${slug}`),
      ...noteList.map((n) => `https://sureshbhandari.com/notes/${n.slug}`),
    ];
    for (const url of expectedUrls) {
      expect(sitemapContent).toContain(`<loc>${url}</loc>`);
    }
    expect(sitemapContent.match(/<loc>/g).length).toBe(expectedUrls.length);
  });

  test('prerendered static HTML files exist in dist', () => {
    const expectedPrerenderedFiles = [
      'projects/index.html',
      ...projectSlugs.map((slug) => `projects/${slug}/index.html`),
      'experience/index.html',
      'about/index.html',
      'stack/index.html',
      'notes/index.html',
      'notes/queue-is-the-spine/index.html',
    ];

    for (const file of expectedPrerenderedFiles) {
      const filePath = path.join(distDir, file);
      expect(fs.existsSync(filePath), `Expected prerendered ${file} to exist in dist/`).toBe(true);
    }
  });

  test('a project with several screenshots renders an interactive gallery with thumbnails', async ({ page }) => {
    const project = readContent('projects').projects.find((p) => p.gallery.length > 1);
    await page.goto(`/projects/${project.slug}`);

    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1);

    // Verify gallery section is displayed
    await expect(page.getByRole('heading', { name: 'Screens', exact: true })).toBeVisible();

    // Verify thumbnail buttons are rendered
    const thumbButtons = await page.locator('.gallery-thumb-btn').all();
    expect(thumbButtons.length).toBe(project.gallery.length);

    // All images must have non-empty alt text
    const images = await page.locator('img').all();
    for (const img of images) {
      const alt = await img.getAttribute('alt');
      expect(alt).toBeTruthy();
      expect(alt?.trim().length).toBeGreaterThan(0);
    }

    // Click on thumbnail 2 and check active screen label update
    await thumbButtons[1].click();
    await expect(page.getByText(`2 of ${project.gallery.length}`).first()).toBeVisible();
    const projectsLink = page.locator('.site-nav__links a', { hasText: 'projects' });
    await expect(projectsLink).toBeVisible();

    // Clicking projects menu item navigates to /projects
    await projectsLink.click();
    await expect(page).toHaveURL(/.*\/projects/);
    await expect(page.locator('h1')).toHaveText(readContent('pages').projects.title);
  });

  test('mcwm-straddle-edge project renders interactive gallery and verified SEO', async ({ page }) => {
    await page.goto('/projects/mcwm-straddle-edge');

    await expect(page).toHaveTitle(/StraddleEDGE/);

    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBe('https://sureshbhandari.com/projects/mcwm-straddle-edge');

    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1);
    await expect(page.locator('h1')).toHaveText(/StraddleEDGE/);

    // Verify gallery section is displayed
    await expect(page.getByRole('heading', { name: 'Screens', exact: true })).toBeVisible();

    // Verify 3 thumbnail buttons are rendered
    const thumbButtons = await page.locator('.gallery-thumb-btn').all();
    expect(thumbButtons.length).toBe(3);

    // All images must have non-empty alt text
    const images = await page.locator('img').all();
    for (const img of images) {
      const alt = await img.getAttribute('alt');
      expect(alt).toBeTruthy();
      expect(alt?.trim().length).toBeGreaterThan(0);
    }

    // Switch between gallery screens
    await thumbButtons[1].click();
    await expect(page.getByText('2 of 3').first()).toBeVisible();
    await thumbButtons[2].click();
    await expect(page.getByText('3 of 3').first()).toBeVisible();
  });

  test('apex-ohol-v8 project renders interactive gallery with loaded signals and paper trading', async ({ page }) => {
    await page.goto('/projects/apex-ohol-v8');

    await expect(page).toHaveTitle(/APEX OHOL/);

    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBe('https://sureshbhandari.com/projects/apex-ohol-v8');

    const h1Count = await page.locator('h1').count();
    expect(h1Count).toBe(1);
    await expect(page.locator('h1')).toHaveText(/APEX OHOL/);

    // Verify gallery section is displayed
    await expect(page.getByRole('heading', { name: 'Screens', exact: true })).toBeVisible();

    // Verify 3 thumbnail buttons are rendered
    const thumbButtons = await page.locator('.gallery-thumb-btn').all();
    expect(thumbButtons.length).toBe(3);

    // All images must have non-empty alt text
    const images = await page.locator('img').all();
    for (const img of images) {
      const alt = await img.getAttribute('alt');
      expect(alt).toBeTruthy();
      expect(alt?.trim().length).toBeGreaterThan(0);
    }

    // Switch between gallery screens
    await thumbButtons[1].click();
    await expect(page.getByText('2 of 3').first()).toBeVisible();
    await thumbButtons[2].click();
    await expect(page.getByText('3 of 3').first()).toBeVisible();
  });

  test('navbar includes projects menu item and navigates to /projects', async ({ page }) => {
    await page.goto('/');

    // Projects menu link is visible in navbar
    const projectsLink = page.locator('.site-nav__links a', { hasText: 'projects' });
    await expect(projectsLink).toBeVisible();

    // Clicking projects menu item navigates to /projects
    await projectsLink.click();
    await expect(page).toHaveURL(/.*\/projects/);
    await expect(page.locator('h1')).toHaveText(/Things I've built and run\./);
  });

  test('every project renders a detail page with a single h1 and an image', async ({ page }) => {
    const slugs = projectSlugs;
    expect(slugs.length).toBeGreaterThan(0);

    for (const slug of slugs) {
      await page.goto(`/projects/${slug}`);
      const h1Count = await page.locator('h1').count();
      expect(h1Count).toBe(1);

      // Verify screenshot preview window is present
      const previewImg = page.locator('.shot__canvas img');
      await expect(previewImg).toBeVisible();
      const alt = await previewImg.getAttribute('alt');
      expect(alt).toBeTruthy();
      expect(alt?.trim().length).toBeGreaterThan(0);
    }
  });
});

