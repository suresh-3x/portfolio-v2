import { ArrowRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { systems, moreSystems } from '../../data/systems';
import { Link } from '../../router';
import Flow from '../../components/Flow';
import SectionHead from '../../components/SectionHead';

const cards = moreSystems.map((m) => ({ ...m, project: projects.find((p) => p.slug === m.slug) }));

export default function Systems() {
  return (
    <section id="work">
      <SectionHead
        title="Systems I'd walk you through."
        sub="How each one is put together, and the number it was built to hit."
      >
        <Link to="/projects" className="more">
          All {projects.length} projects <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </SectionHead>

      <div className="systems">
        {systems.map((s) => (
          <article className="cell sys" key={s.id}>
            <div>
              <p className="sys__meta">
                <b>{s.where}</b>
                <span>{s.when}</span>
              </p>
              <h3 className="sys__title">{s.title}</h3>
              <p className="sys__summary">{s.summary}</p>
              <dl className="stats">
                {s.stats.map(([value, label]) => (
                  <div key={label}>
                    <dt className="stat__value">{value}</dt>
                    <dd className="stat__label">{label}</dd>
                  </div>
                ))}
              </dl>
              <div className="sys__links">
                {s.links.map((l) => (
                  <Link key={l.to} to={l.to} className="more">
                    {l.label} <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="sys__viz">
              <Flow steps={s.flow} label={`${s.title}: how a request moves through it`} />
              <p className="sys__caption">{s.caption}</p>
            </div>
          </article>
        ))}

        <div className="sys-more">
          {cards.map((c) => (
            <article className="cell sys-card" key={c.slug}>
              <Link to={`/projects/${c.slug}`} className="sys-card__img" aria-label={`${c.title} case study`}>
                <img src={c.project.image} alt={`${c.title} screenshot`} loading="lazy" decoding="async" />
              </Link>
              <div className="sys-card__body">
                <p className="sys__meta">
                  <b>{c.kind}</b>
                  <span>{c.year}</span>
                </p>
                <h3 className="sys-card__title">{c.title}</h3>
                <p className="sys-card__text">{c.text}</p>
                <dl className="stats">
                  <div>
                    <dt className="stat__value">{c.stat[0]}</dt>
                    <dd className="stat__label">{c.stat[1]}</dd>
                  </div>
                </dl>
                <div className="sys-card__links">
                  <Link to={`/projects/${c.slug}`} className="more">
                    Case study <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <Link to={`/notes/${c.note}`} className="more">
                    Write-up <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
