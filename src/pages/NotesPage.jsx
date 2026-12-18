import { ArrowRight } from 'lucide-react';
import { Link } from '../router';
import { notes } from '../data/notes';
import { formatNoteDate } from '../utils/formatNoteDate';
import Breadcrumbs from '../components/Breadcrumbs';

export default function NotesPage() {
  return (
    <div className="page-container">
      <Breadcrumbs current="Notes" />

      <header className="page-header">
        <h1>Notes from production.</h1>
        <p className="page-header__sub">
          Short write-ups on queues, payments and AI pipelines, mostly about what broke and why.
        </p>
      </header>

      <div className="notes-list">
        {notes.map((note) => (
          <article key={note.slug} className="cell note-card">
            <p className="note-card__meta">
              {formatNoteDate(note.date)}, {note.readingTime || '5 min read'}
            </p>
            <h2 className="note-card__title">
              <Link to={`/notes/${note.slug}`}>{note.title}</Link>
            </h2>
            <p className="note-card__abstract">{note.abstract}</p>
            <ul className="chips" aria-label="Topics">
              {note.tags.map((tag) => <li key={tag} className="chip">{tag}</li>)}
            </ul>
            <Link to={`/notes/${note.slug}`} className="more">
              Read the note <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
