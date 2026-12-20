// Case studies. Content lives in content/projects.json.
import data from '../../content/projects.json' with { type: 'json' };

const specKey = (label) => label.trim().toLowerCase().replace(/\s+/g, '_');

export const projects = data.projects.map((p) => ({
  ...p,
  // the page reads specs as an object keyed by snake_case label
  tech_details: Object.fromEntries(p.tech_details.map((t) => [specKey(t.label), t.value])),
  // keep only the links that are filled in
  links: Object.fromEntries(Object.entries(p.links || {}).filter(([, url]) => url)),
  gallery: p.gallery && p.gallery.length > 0 ? p.gallery : undefined,
}));

export const projectCategories = ['All', ...data.categories];
