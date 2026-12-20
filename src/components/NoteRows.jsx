import { notes } from '../data/notes';
import { Link } from '../router';
import { formatNoteDate } from '../utils/formatNoteDate';

const sorted = [...notes].sort((a, b) => b.date.localeCompare(a.date));

// Write-ups as open rows: title and abstract on the left, date and reading time on the right.
// Newest first. `limit` caps the list (homepage).
export default function NoteRows({ limit, as = 'h3' }) {
  const Heading = as;
  const rows = limit ? sorted.slice(0, limit) : sorted;
  return (
    <ul className="note-rows">
      {rows.map((n) => (
        <li key={n.slug} className="note-row">
          <Link to={`/notes/${n.slug}`}>
            <span className="note-row__main">
              <Heading className="note-row__title">{n.title}</Heading>
              <span className="note-row__abstract">{n.abstract}</span>
            </span>
            <span className="note-row__meta">{formatNoteDate(n.date)}, {n.readingTime || '5 min read'}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
