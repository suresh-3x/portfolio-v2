import { ArrowRight } from 'lucide-react';
import { principles } from '../data/principles';
import { Link } from '../router';

const linkLabel = (to) => {
  if (to.startsWith('/notes')) return 'Where I learned it';
  if (to.startsWith('/projects')) return 'See it in a system';
  return 'See it in my history';
};

// The four build rules as open columns, each under one hairline. Every rule
// carries a link, so the four columns have the same shape.
export default function PrincipleList({ className = 'principles' }) {
  return (
    <div className={className}>
      {principles.map((p) => (
        <article className="principle" key={p.title}>
          <h3 className="principle__title">{p.title}</h3>
          <p className="principle__text">{p.text}</p>
          <Link to={p.to} className="more">
              {linkLabel(p.to)}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
        </article>
      ))}
    </div>
  );
}
