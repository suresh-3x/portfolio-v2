import { ArrowRight } from 'lucide-react';
import { principles } from '../data/principles';
import { Link } from '../router';

// The four build rules as open columns, each under one hairline.
export default function PrincipleList({ className = 'principles' }) {
  return (
    <div className={className}>
      {principles.map((p) => (
        <article className="principle" key={p.title}>
          <h3 className="principle__title">{p.title}</h3>
          <p className="principle__text">{p.text}</p>
          {p.to && (
            <Link to={p.to} className="more">
              {p.to.startsWith('/notes') ? 'Where I learned it' : 'See it in a system'}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}
