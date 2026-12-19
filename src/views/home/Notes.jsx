import { ArrowRight } from 'lucide-react';
import { notes } from '../../data/notes';
import { Link } from '../../router';
import { formatNoteDate } from '../../utils/formatNoteDate';
import SectionHead from '../../components/SectionHead';

// Lead with the write-up closest to the day job; the rest follow, newest first.
const lead = notes.find((n) => n.slug === 'zero-fault-wallet') || notes[0];
const rest = notes.filter((n) => n !== lead).sort((a, b) => b.date.localeCompare(a.date));

export default function Notes() {
  return (
    <section id="notes">
      <SectionHead title="Notes from production." sub="Write-ups on queues, payments and AI pipelines, mostly about what broke and why.">
        <Link to="/notes" className="more">
          All {notes.length} notes <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </SectionHead>

      <div className="notes-grid">
        <article className="cell note-lead">
          <p className="note-lead__meta">{formatNoteDate(lead.date)}, {lead.readingTime}</p>
          <h3 className="note-lead__title">
            <Link to={`/notes/${lead.slug}`}>{lead.title}</Link>
          </h3>
          <p className="note-lead__abstract">{lead.abstract}</p>
          <ul className="note-lead__takeaways" aria-label="Takeaways">
            {lead.takeaways.slice(0, 3).map((t) => <li key={t}>{t}</li>)}
          </ul>
          <Link to={`/notes/${lead.slug}`} className="more">
            Read the note <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </article>

        <div className="cell note-list">
          <ul className="note-list__rows">
            {rest.map((n) => (
              <li key={n.slug} className="note-row">
                <Link to={`/notes/${n.slug}`}>
                  <span className="note-row__meta">{formatNoteDate(n.date)}, {n.readingTime}</span>
                  <span className="note-row__title">{n.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
