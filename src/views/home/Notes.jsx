import { ArrowRight } from 'lucide-react';
import { notes } from '../../data/notes';
import { home } from '../../data/site';
import { Link } from '../../router';
import NoteRows from '../../components/NoteRows';
import SectionHead from '../../components/SectionHead';

export default function Notes() {
  return (
    <section id="notes">
      <SectionHead title={home.notes.title} sub={home.notes.sub}>
        <Link to="/notes" className="more">
          All {notes.length} notes <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </SectionHead>
      <NoteRows limit={4} />
    </section>
  );
}
