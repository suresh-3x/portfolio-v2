import { notes } from '../data/notes';
import { Link } from '../router';
import { formatNoteDate } from '../utils/formatNoteDate';

const sorted = [...notes].sort((a, b) => b.date.localeCompare(a.date));

// Every write-up as an index row: date, title with its abstract, reading time. Newest first.
export default function NoteRows() {
  return (
    <ul className="note-rows">
      {sorted.map((n) => (
        <li key={n.slug} className="note-row">
          <Link to={`/notes/${n.slug}`}>
            <span className="note-row__date">{formatNoteDate(n.date)}</span>
            <span className="note-row__main">
              <span className="note-row__title">{n.title}</span>
              <span className="note-row__abstract">{n.abstract}</span>
            </span>
            <span className="note-row__time">{n.readingTime}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
