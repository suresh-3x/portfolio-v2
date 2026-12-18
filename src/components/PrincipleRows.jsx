import { principles } from '../data/principles';
import { Link } from '../router';

// The four build rules as ruled rows: the rule on the left, what it means on the right.
export default function PrincipleRows({ as = 'h3' }) {
  const Heading = as;
  return (
    <div className="principles">
      {principles.map((p) => (
        <article className="principle" key={p.title}>
          <Heading className="principle__title">{p.title}</Heading>
          <div>
            <p className="principle__text">{p.text}</p>
            {p.to && (
              <Link to={p.to} className="more">
                {p.to.startsWith('/notes') ? 'Where I learned it' : 'See it in a system'}
              </Link>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
