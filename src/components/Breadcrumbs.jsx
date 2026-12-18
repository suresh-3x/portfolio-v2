import { Link } from '../router';

// trail: [{ label, to }] for the parents, then the current page as a plain label.
export default function Breadcrumbs({ trail = [], current }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {trail.map((t) => (
        <span key={t.to} style={{ display: 'contents' }}>
          <span className="breadcrumbs__sep" aria-hidden="true">/</span>
          <Link to={t.to}>{t.label}</Link>
        </span>
      ))}
      <span className="breadcrumbs__sep" aria-hidden="true">/</span>
      <span aria-current="page">{current}</span>
    </nav>
  );
}
