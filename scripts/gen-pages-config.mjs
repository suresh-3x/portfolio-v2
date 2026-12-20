// Writes .pages.yml, the form definition Pages CMS (https://pagescms.org) uses to
// edit the JSON files in content/. The forms are derived from the shape of those
// files, so every key in them gets a field and nothing is dropped on save.
//
//   node scripts/gen-pages-config.mjs          write .pages.yml
//   node scripts/gen-pages-config.mjs --check  exit 1 if .pages.yml is out of date
//
// Run it after adding or renaming a key in content/*.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = path.join(root, 'content');
const target = path.join(root, '.pages.yml');

// One entry per file, in the order they appear in the CMS sidebar.
const FILES = [
  ['profile', 'Profile and bio'],
  ['home', 'Homepage'],
  ['journey', 'Story: how I got here'],
  ['experience', 'Experience'],
  ['systems', 'Homepage systems'],
  ['principles', 'Build rules'],
  ['stack', 'Stack'],
  ['projects', 'Projects and case studies'],
  ['notes', 'Notes'],
  ['pages', 'Page headings'],
];

const LABELS = {
  to: 'Links to (site path)',
  when: 'When',
  where: 'Where',
  seo: 'Search and sharing',
  seo_description: 'Search description',
  atsKeywords: 'Search keywords',
  coreStack: 'Core stack',
  ctaTitle: 'Call to action title',
  ctaText: 'Call to action text',
  statValue: 'Number',
  statLabel: 'What the number means',
  gate: 'Can stop the line (circuit breaker, sign-off)',
  current: 'This is the current step',
  endYear: 'End year (empty if current)',
  endMonth: 'End month (empty if current)',
  more: 'Smaller builds',
  slug: 'Slug (used in the page address)',
  note: 'Note',
  tech_details: 'Technical specifications',
  key_metrics: 'Key figures',
};

// How a collapsed list item is titled in the editor.
const SUMMARIES = {
  roles: '{role}, {company}',
  points: '{metric}',
  stats: '{value} {label}',
  flow: '{name}',
  links: '{label}',
  steps: '{when}: {title}',
  key_metrics: '{label}: {value}',
  impactMetrics: '{value} {label}',
};
const SUMMARY_KEYS = ['title', 'label', 'heading', 'name', 'value'];

const LONG_TEXT = new Set([
  'summary', 'description', 'long_description', 'problem', 'solution', 'architecture_summary',
  'intro', 'text', 'caption', 'abstract', 'sub', 'tagline', 'image_caption', 'seo_description',
  'paragraphs', 'highlights', 'takeaways', 'ctaText',
]);
const NUMBERS = new Set(['endYear', 'endMonth']);
const IMAGES = new Set(['image', 'src']);

const humanize = (key) => {
  const words = key.replace(/_/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

// Union of keys across list items, in first-seen order, with a sample value for each.
function mergeItems(items) {
  const merged = {};
  for (const item of items) {
    for (const [k, v] of Object.entries(item)) {
      const empty = v === null || v === '' || (Array.isArray(v) && v.length === 0);
      if (!(k in merged) || (!empty && isEmpty(merged[k]))) merged[k] = v;
    }
  }
  return merged;
}
const isEmpty = (v) => v === null || v === '' || (Array.isArray(v) && v.length === 0);

function field(name, value) {
  const f = { name, label: LABELS[name] || humanize(name) };
  const scalarType = (v) => {
    if (IMAGES.has(name)) return 'image';
    if (NUMBERS.has(name) || typeof v === 'number') return 'number';
    if (typeof v === 'boolean') return 'boolean';
    return LONG_TEXT.has(name) || (typeof v === 'string' && v.length > 110) ? 'text' : 'string';
  };

  if (Array.isArray(value)) {
    const sample = value.find((v) => v !== null && v !== undefined);
    if (sample && typeof sample === 'object') {
      const merged = mergeItems(value);
      const keys = Object.keys(merged);
      const summary = SUMMARIES[name] || `{${SUMMARY_KEYS.find((k) => keys.includes(k)) || keys[0]}}`;
      f.type = 'object';
      f.list = { collapsible: { collapsed: true, summary } };
      f.fields = keys.map((k) => field(k, merged[k]));
    } else {
      f.type = value.some((v) => typeof v === 'string' && v.length > 110) || LONG_TEXT.has(name) ? 'text' : 'string';
      f.list = true;
    }
  } else if (value && typeof value === 'object') {
    f.type = 'object';
    f.fields = Object.entries(value).map(([k, v]) => field(k, v));
  } else {
    f.type = scalarType(value);
  }
  return f;
}

// Minimal YAML writer: mappings, lists and JSON-quoted strings (valid YAML).
function yaml(value, indent = 0) {
  const pad = '  '.repeat(indent);
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        const body = yaml(item, indent + 1);
        return `${pad}- ${body.trimStart()}`;
      })
      .join('\n');
  }
  if (value && typeof value === 'object') {
    return Object.entries(value)
      .map(([k, v]) => {
        if (v && typeof v === 'object') return `${pad}${k}:\n${yaml(v, indent + 1)}`;
        return `${pad}${k}: ${typeof v === 'string' ? JSON.stringify(v) : v}`;
      })
      .join('\n');
  }
  return `${pad}${typeof value === 'string' ? JSON.stringify(value) : value}`;
}

export function render() {
  const content = FILES.map(([name, label]) => {
    const data = JSON.parse(fs.readFileSync(path.join(contentDir, `${name}.json`), 'utf8'));
    return {
      name,
      label,
      type: 'file',
      path: `content/${name}.json`,
      format: 'json',
      fields: Object.entries(data).map(([k, v]) => field(k, v)),
    };
  });
  const config = { media: { input: 'public/images', output: '/images' }, content };
  return [
    '# Editing forms for Pages CMS (https://app.pagescms.org).',
    '# Generated from the files in content/ by scripts/gen-pages-config.mjs.',
    '# Do not edit by hand: change the content files, then run the script.',
    '',
    yaml(config),
    '',
  ].join('\n');
}

/** Content files that exist on disk but are missing from FILES, and the reverse. */
export function unlisted() {
  const onDisk = fs.readdirSync(contentDir).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
  const listed = FILES.map(([name]) => name);
  return { missing: onDisk.filter((f) => !listed.includes(f)), stale: listed.filter((f) => !onDisk.includes(f)) };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const next = render();
  if (process.argv.includes('--check')) {
    const current = fs.existsSync(target) ? fs.readFileSync(target, 'utf8') : '';
    if (current !== next) {
      console.error('.pages.yml is out of date. Run: node scripts/gen-pages-config.mjs');
      process.exit(1);
    }
    console.log('.pages.yml is up to date');
  } else {
    fs.writeFileSync(target, next);
    console.log(`wrote .pages.yml (${next.split('\n').length} lines)`);
  }
}
