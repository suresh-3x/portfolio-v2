import React from 'react';
import { useRouter, Link } from '../router';
import PagerFooter from '../components/PagerFooter';
import { notes } from '../data/notes';
import { profile } from '../data/profile';
import { ArrowLeft } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { formatNoteDate } from '../utils/formatNoteDate';
import { systemFor } from '../data/systems';
import SystemFigure from '../components/SystemFigure';

export default function NoteDetailPage() {
  const { route } = useRouter();
  const slug = route.params?.slug;
  const note = route.data || notes.find((n) => n.slug === slug);

  if (!note) {
    return (
      <div className="page-container notfound">
        <h1>Note not found</h1>
        <p className="notfound__sub">That note moved or never existed.</p>
        <Link to="/notes" className="btn-action btn-action--primary">
          <ArrowLeft size={14} aria-hidden="true" /> Back to all notes
        </Link>
      </div>
    );
  }

  const system = systemFor(`/notes/${note.slug}`);

  // Prev / next note navigation
  const currentIndex = notes.findIndex((n) => n.slug === note.slug);
  const prevNote = currentIndex > 0 ? notes[currentIndex - 1] : null;
  const nextNote = currentIndex < notes.length - 1 ? notes[currentIndex + 1] : null;

  return (
    <div className="page-container note-article">
      <Breadcrumbs trail={[{ label: 'Notes', to: '/notes' }]} current={note.title} />

      <header className="page-header">
        <div className="note-meta">
          <span>{formatNoteDate(note.date)}</span>
          <span>{note.readingTime || '5 min read'}</span>
          <span>{profile.name}</span>
        </div>

        <h1>{note.title}</h1>

        <ul className="chips" aria-label="Topics">
          {note.tags.map((tag) => <li key={tag} className="chip">{tag}</li>)}
        </ul>
      </header>

      <p className="note-abstract">{note.abstract}</p>

      {system && (
        <SystemFigure system={system} className="sys__viz--page" />
      )}

      {/* Structured Content Sections */}
      <article className="note-content">
        {note.sections && note.sections.map((section, sIdx) => (
          <section key={sIdx}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((p, pIdx) => (
              <p key={pIdx}>{p}</p>
            ))}
          </section>
        ))}

        {/* Key Takeaways */}
        {note.takeaways && note.takeaways.length > 0 && (
          <div className="note-takeaways">
            <h3>Key takeaways</h3>
            <ul className="highlights-list">
              {note.takeaways.map((takeaway, tIdx) => (
                <li key={tIdx}>{takeaway}</li>
              ))}
            </ul>
          </div>
        )}
      </article>

      <PagerFooter prev={prevNote} next={nextNote} base="/notes" allLabel="All notes" />
    </div>
  );
}
