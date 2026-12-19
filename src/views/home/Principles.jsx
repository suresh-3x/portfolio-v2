import { ArrowRight } from 'lucide-react';
import { principles } from '../../data/principles';
import { Link } from '../../router';
import SectionHead from '../../components/SectionHead';

export default function Principles() {
  return (
    <section id="principles">
      <SectionHead title="How I build." sub="Four rules that came out of production, not a book." />
      <div className="principles">
        {principles.map((p) => (
          <article className="cell principle" key={p.title}>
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
    </section>
  );
}
