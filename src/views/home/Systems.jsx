import { ArrowRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { systems, moreSystems } from '../../data/systems';
import { Link } from '../../router';
import Flow from '../../components/Flow';
import SectionHead from '../../components/SectionHead';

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
        <div className="sys-list">
          {systems.map((s) => (
            <article className="cell sys" key={s.id}>
              <div className="sys__head">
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
              </div>

              <Flow steps={s.flow} label={`${s.title}: how a request moves through it`} />

              <div className="sys__foot">
                <p className="sys__caption">{s.caption}</p>
                <div className="sys__links">
                  {s.links.map((l) => (
                    <Link key={l.to} to={l.to} className="more">
                      {l.label} <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="sys-more">
          {moreSystems.map((c) => (
            <article className="cell sys-card" key={c.slug}>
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
