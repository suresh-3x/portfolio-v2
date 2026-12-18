import { Link } from '../router';
import { systems } from '../data/systems';
import Breadcrumbs from '../components/Breadcrumbs';
import SectionHead from '../components/SectionHead';
import StackTable from '../components/StackTable';

export default function StackPage() {
  return (
    <div className="page-container">
      <Breadcrumbs current="Stack" />

      <header className="page-header">
        <h1>Stack</h1>
        <p className="page-header__sub">
          Four areas, sixteen tools. Everything here has run in production, and I would defend each one in an interview.
        </p>
      </header>

      <div className="doc">
        <section>
          <SectionHead title="Tools" sub="What each area is for, and where it was proven." />
          <div className="sec-body">
            <StackTable />
          </div>
        </section>

        <section>
          <SectionHead title="In production" sub="Where these tools fit together." />
          <div className="sec-body">
            <dl className="rows">
              {systems.map((s) => (
                <div key={s.id}>
                  <dt>{s.title}</dt>
                  <dd>
                    {s.summary}{' '}
                    <Link to={s.links[0].to} className="lnk">{s.links[0].label}</Link>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="doc-note" style={{ marginTop: '1.1rem' }}>
              Every project has a case study with its own stack: <Link to="/projects" className="lnk">Projects</Link>.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
