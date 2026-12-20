import Breadcrumbs from '../components/Breadcrumbs';
import NoteRows from '../components/NoteRows';
import { pages } from '../data/site';

export default function NotesPage() {
  return (
    <div className="page-container">
      <Breadcrumbs current="Notes" />

      <header className="page-header">
        <h1>{pages.notes.title}</h1>
        <p className="page-header__sub">{pages.notes.sub}</p>
      </header>

      <NoteRows as="h2" />
    </div>
  );
}
