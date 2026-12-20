import Breadcrumbs from '../components/Breadcrumbs';
import NoteRows from '../components/NoteRows';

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

      <NoteRows as="h2" />
    </div>
  );
}
