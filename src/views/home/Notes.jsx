import { notes } from '../../data/notes';
import { Link } from '../../router';
import NoteRows from '../../components/NoteRows';
import SectionHead from '../../components/SectionHead';

export default function Notes() {
  return (
    <section id="notes">
      <SectionHead title="Notes" sub="Write-ups on queues, payments and AI pipelines, mostly about what broke and why.">
        <Link to="/notes" className="more">All {notes.length} notes</Link>
      </SectionHead>
      <div className="sec-body">
        <NoteRows />
      </div>
    </section>
  );
}
