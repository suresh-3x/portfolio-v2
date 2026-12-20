# sureshbhandari.com

Portfolio site. React and Vite, prerendered to static HTML, deployed on Vercel from `main`.

## Editing content

Every word and number on the site lives in plain JSON files under `content/`. No code change is needed to edit them.

| File | What it holds |
| --- | --- |
| `content/profile.json` | Name, title, tagline, contact links, bio, core stack, education, search description |
| `content/home.json` | Hero text and the two proof cards, section headings, contact block |
| `content/journey.json` | The five steps of the story line |
| `content/experience.json` | Roles and their metrics |
| `content/systems.json` | The three system cards and the three smaller builds on the homepage |
| `content/principles.json` | The four build rules |
| `content/stack.json` | Stack areas, tools and proof lines |
| `content/projects.json` | Project categories and every case study |
| `content/notes.json` | Every note |
| `content/pages.json` | Headings on the subpages |

### From a browser or phone

1. Open [app.pagescms.org](https://app.pagescms.org) and sign in with GitHub.
2. Pick this repository. The forms come from `.pages.yml`.
3. Edit and save. Each save is a commit to `main`, and Vercel publishes it in about a minute.

Images uploaded through the editor go to `public/images`.

The sitemap is written at build time from the projects and notes in the content files, so a new page appears in it without further work.

The same goes for the text a browser never shows: the search descriptions, the structured data and the no-script fallback in `index.html` are filled in from the content files by `scripts/static-shell.mjs` on every build.

The share card (`public/og-image.png`, the picture shown when the link is pasted into LinkedIn or Slack) is an image, so it does not update by itself. After changing the hero numbers, redraw it with `node scripts/generate-og-image.mjs` (needs Chrome installed).

### Safety net

`npm run build` starts with `node scripts/check-content.mjs`. It stops the build when an edit would break a page: an empty required field, a duplicate slug, a link to a page that does not exist, a missing image, an em or en dash, or a card that needs three numbers and has two. When it fails, Vercel keeps the last good version live and the build log says what to fix.

### Adding a new field

Add the key to the JSON file, read it in the component, then run `npm run cms:config` to regenerate `.pages.yml` so the editor shows it. A test fails if the forms and the content files drift apart.

## Development

```bash
npm install
npm run dev          # local site
npm run build        # content check, build, prerender
npx playwright test  # needs `npm run preview` running
```
