// Write-ups. Content lives in content/notes.json.
import data from '../../content/notes.json' with { type: 'json' };

export const notes = data.notes.map((n) => ({ ...n, href: `/notes/${n.slug}` }));
