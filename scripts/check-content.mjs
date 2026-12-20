// Guards the content files before every build. Content can be edited outside the
// code (Pages CMS commits straight to content/*.json), so a bad edit has to stop
// the build here instead of shipping a broken page. Vercel keeps the last good
// version live when this fails.
// Run: node scripts/check-content.mjs  (it also runs as the first step of the build)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { profile, summary, education, seo } from '../src/data/profile.js';
import { experienceEntries } from '../src/data/experience.js';
import { projects, projectCategories } from '../src/data/projects.js';
import { notes } from '../src/data/notes.js';
import { systems, moreSystems } from '../src/data/systems.js';
import { principles } from '../src/data/principles.js';
import { journey } from '../src/data/journey.js';
import { primarySkillsets } from '../src/data/skills.js';
import { home, pages } from '../src/data/site.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const errors = [];
const fail = (msg) => errors.push(msg);
const filled = (v) => typeof v === 'string' && v.trim().length > 0;
const need = (cond, msg) => { if (!cond) fail(msg); };

// 1. No em or en dashes anywhere in the content.
const DASH = /[–—]/;
for (const file of fs.readdirSync(path.join(root, 'content')).filter((f) => f.endsWith('.json'))) {
  const text = fs.readFileSync(path.join(root, 'content', file), 'utf8');
  const at = text.search(DASH);
  if (at !== -1) fail(`${file}: em or en dash near "${text.slice(Math.max(0, at - 40), at + 20).replace(/\s+/g, ' ')}"`);
}

// 2. The pieces every page needs.
for (const key of ['name', 'title', 'tagline', 'location', 'email', 'github', 'linkedin', 'bookingUrl', 'resumeUrl']) {
  need(filled(profile[key]), `profile.json: "${key}" is empty`);
}
need(filled(summary), 'profile.json: "summary" is empty');
need(filled(education.degree), 'profile.json: education.degree is empty');
need(filled(seo.title) && filled(seo.description), 'profile.json: seo title and description are required');

const unique = (list, label) => {
  const seen = new Set();
  for (const v of list) {
    if (seen.has(v)) fail(`${label}: "${v}" is used twice`);
    seen.add(v);
  }
};
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

need(projects.length > 0, 'projects.json: no projects');
unique(projects.map((p) => p.slug), 'projects.json slug');
for (const p of projects) {
  need(SLUG.test(p.slug || ''), `projects.json: slug "${p.slug}" must be lowercase words joined by hyphens`);
  for (const key of ['title', 'category', 'description', 'image']) need(filled(p[key]), `projects.json: ${p.slug} has no ${key}`);
  need(projectCategories.includes(p.category), `projects.json: ${p.slug} uses category "${p.category}", which is not in the categories list`);
  need(Number.isInteger(p.year), `projects.json: ${p.slug} needs a year`);
  for (const img of [p.image, ...(p.gallery || []).map((g) => g.src)]) {
    if (filled(img) && !fs.existsSync(path.join(root, 'public', img))) fail(`projects.json: ${p.slug} points at a missing image ${img}`);
  }
}

need(notes.length > 0, 'notes.json: no notes');
unique(notes.map((n) => n.slug), 'notes.json slug');
for (const n of notes) {
  need(SLUG.test(n.slug || ''), `notes.json: slug "${n.slug}" must be lowercase words joined by hyphens`);
  for (const key of ['title', 'abstract', 'readingTime']) need(filled(n[key]), `notes.json: ${n.slug} has no ${key}`);
  need(/^\d{4}-\d{2}$/.test(n.date || ''), `notes.json: ${n.slug} date must look like 2026-08`);
  need(Array.isArray(n.sections) && n.sections.length > 0, `notes.json: ${n.slug} has no sections`);
}

need(experienceEntries.length > 0, 'experience.json: no roles');
unique(experienceEntries.map((e) => e.id), 'experience.json id');
for (const e of experienceEntries) {
  for (const key of ['id', 'role', 'company', 'period', 'intro']) need(filled(e[key]), `experience.json: ${e.id || e.company} has no ${key}`);
  need(Number.isInteger(e.year) && Number.isInteger(e.month), `experience.json: ${e.id} needs a start year and month`);
  need(e.points.length > 0, `experience.json: ${e.id} has no points`);
}
need(experienceEntries.filter((e) => !e.end).length === 1, 'experience.json: exactly one role should have no end year (the current one)');

// 3. Links between content files resolve.
const paths = new Set([
  '/', '/about', '/projects', '/experience', '/stack', '/notes',
  ...projects.map((p) => `/projects/${p.slug}`),
  ...notes.map((n) => `/notes/${n.slug}`),
]);
for (const p of principles) need(paths.has(p.to), `principles.json: "${p.title}" links to ${p.to}, which is not a page`);
for (const s of systems) {
  for (const l of s.links) need(paths.has(l.to), `systems.json: "${s.title}" links to ${l.to}, which is not a page`);
}
for (const m of moreSystems) {
  need(paths.has(`/projects/${m.slug}`), `systems.json: smaller build "${m.title}" has no project with slug ${m.slug}`);
  need(paths.has(`/notes/${m.note}`), `systems.json: smaller build "${m.title}" has no note with slug ${m.note}`);
}

// 4. Shapes the layout depends on.
for (const [where, stats] of [['home.json hero.now', home.hero.now.stats], ['home.json hero.largest', home.hero.largest.stats], ...systems.map((s) => [`systems.json "${s.title}"`, s.stats])]) {
  need(stats.length === 3, `${where}: needs exactly 3 numbers (the cards are built for three), found ${stats.length}`);
}
for (const s of systems) {
  need(s.flow.length >= 2 && s.flow.length <= 6, `systems.json "${s.title}": a pipeline needs 2 to 6 stages`);
  for (const f of s.flow) need(filled(f.name) && filled(f.note), `systems.json "${s.title}": every stage needs a name and a note`);
}
need(journey.length === 5, `journey.json: the story line is built for 5 steps, found ${journey.length}`);
need(journey.filter((s) => s.current).length === 1, 'journey.json: exactly one step should be marked current');
need(primarySkillsets.length > 0, 'stack.json: no areas');
for (const section of ['systems', 'principles', 'experience', 'stack', 'notes']) {
  need(filled(home[section]?.title) && filled(home[section]?.sub), `home.json: ${section} needs a title and a line under it`);
}
for (const page of ['projects', 'experience', 'stack', 'notes']) need(filled(pages[page]?.title), `pages.json: ${page} has no title`);

if (errors.length) {
  console.error('CONTENT CHECK FAILED:\n - ' + errors.join('\n - '));
  process.exit(1);
}
console.log('content check OK');
