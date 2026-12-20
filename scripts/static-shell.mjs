// Fills the parts of index.html that a browser never shows but search engines,
// link previews and no-JS readers do: the descriptions, the structured data and
// the <noscript> fallback. They are written from the content files on every
// build, so they cannot keep naming a project or a claim that the site dropped.
import fs from 'node:fs';

const SITE = 'https://sureshbhandari.com';
const read = (name) => JSON.parse(fs.readFileSync(new URL(`../content/${name}.json`, import.meta.url), 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function projectItem(p, i) {
  const repo = p.links && p.links.github;
  return {
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': repo ? 'SoftwareSourceCode' : 'CreativeWork',
      name: p.title,
      url: `${SITE}/projects/${p.slug}`,
      ...(repo ? { codeRepository: repo } : {}),
      description: p.description,
      creator: { '@id': `${SITE}/#person` },
    },
  };
}

function noscript(profile, projects, notes) {
  const item = (href, label, text) => `        <li><a href="${esc(href)}">${esc(label)}</a>${text ? `: ${esc(text)}` : ''}</li>`;
  return `<noscript>
    <div style="max-width: 800px; margin: 0 auto; padding: 2rem; font-family: sans-serif; color: #111; line-height: 1.6;">
      <h1>${esc(profile.name)}</h1>
      <p><strong>${esc(profile.title)}</strong> | ${esc(profile.location)}</p>
      <p>${esc(profile.summary)}</p>
      <h2>Projects</h2>
      <ul>
${projects.map((p) => item(`/projects/${p.slug}`, p.title, p.description)).join('\n')}
      </ul>
      <h2>Notes</h2>
      <ul>
${notes.map((n) => item(`/notes/${n.slug}`, n.title)).join('\n')}
      </ul>
      <h2>Contact and links</h2>
      <ul>
${[
    item('/experience', 'Experience'),
    item(profile.github, profile.githubLabel),
    item(profile.linkedin, profile.linkedinLabel),
    item(profile.bookingUrl, 'Book a call'),
    item(`mailto:${profile.email}`, profile.email),
    item('/resume', 'Resume (PDF)'),
  ].join('\n')}
      </ul>
    </div>
  </noscript>`;
}

export function fillShell(html) {
  const profile = read('profile');
  const { projects } = read('projects');
  const { notes } = read('notes');
  const description = esc(profile.seo.description);

  // one description everywhere it appears
  html = html.replace(
    /(<meta\s+(?:name|property)="(?:description|og:description|twitter:description)"\s+content=")[^"]*(")/g,
    (_, open, close) => `${open}${description}${close}`,
  );

  // structured data: the person's description and the project list
  html = html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_, open, json, close) => {
    const data = JSON.parse(json);
    for (const node of data['@graph']) {
      if (node['@type'] === 'Person') {
        node.jobTitle = profile.title;
        node.description = profile.seo.description;
      }
      if (node['@type'] === 'ItemList') {
        node.name = 'Projects';
        node.itemListElement = projects.map(projectItem);
      }
    }
    return `${open}\n${JSON.stringify(data, null, 2)}\n  ${close}`;
  });

  // what a reader without JavaScript gets on the home page
  return html.replace(/<noscript>[\s\S]*?<\/noscript>/, () => noscript(profile, projects, notes));
}

export default function staticShell() {
  return { name: 'static-shell', transformIndexHtml: (html) => fillShell(html) };
}
