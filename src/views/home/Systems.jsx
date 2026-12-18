import { notes } from '../../data/notes';
import { projects } from '../../data/projects';
import { systems, moreSystems } from '../../data/systems';
import { Link } from '../../router';
import SystemFigure from '../../components/SystemFigure';
import SectionHead from '../../components/SectionHead';

const rulesFor = (s) => notes.find((n) => n.slug === s.note)?.takeaways || [];

export default function Systems() {
  return (
    <section id="work">
      <SectionHead
        title="Systems"
        sub="Three I would walk you through: how each is put together, the numbers it had to hit, and the rules it runs on."
      >
        <Link to="/projects" className="more">All {projects.length} projects</Link>
      </SectionHead>

      <div className="sec-body">
        {systems.map((s, i) => (
          <article className="sys" key={s.id}>
            <div className="sys__head">
              <h3 className="sys__title">{s.title}</h3>
              <p className="sys__meta">{s.where}, {s.when}</p>
            </div>
            <p className="sys__summary">{s.summary}</p>

            <SystemFigure system={s} no={i + 1} />

            <div className="sys__detail">
              <div>
                <h4 className="sys__label">Numbers</h4>
                <dl className="sys__nums">
                  {s.stats.map(([value, label]) => (
                    <div key={label}>
                      <dt>{value}</dt>
                      <dd>{label}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h4 className="sys__label">Design rules</h4>
                <ul className="sys__rules">
                  {rulesFor(s).map((rule) => <li key={rule}>{rule}</li>)}
                </ul>
              </div>
            </div>

            <div className="sys__links">
              {s.links.map((l) => (
                <Link key={l.to} to={l.to} className="more">{l.label}</Link>
              ))}
            </div>
          </article>
        ))}

        <div className="sys-more">
          <h3 className="sys-more__title">Smaller builds</h3>
          <table className="tbl">
            <thead>
              <tr>
                <th scope="col">Project</th>
                <th scope="col">What it does</th>
                <th scope="col">Result</th>
                <th scope="col">Read</th>
              </tr>
            </thead>
            <tbody>
              {moreSystems.map((m) => (
                <tr key={m.slug} className="sys-card">
                  <th scope="row" className="nowrap">
                    {m.title}
                    <span className="tbl__sub">{m.kind}, {m.year}</span>
                  </th>
                  <td>{m.text}</td>
                  <td>
                    <span className="num">{m.stat[0]}</span>
                    <span className="tbl__sub">{m.stat[1]}</span>
                  </td>
                  <td>
                    <span className="sys-more__links">
                      <Link to={`/projects/${m.slug}`} className="more" aria-label={`${m.title} case study`}>Case study</Link>
                      <Link to={`/notes/${m.note}`} className="more" aria-label={`${m.title} write-up`}>Write-up</Link>
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
