import { profile, summary, education } from '../data/profile';
import Breadcrumbs from '../components/Breadcrumbs';
import ContactRows from '../components/ContactRows';
import Journey from '../components/Journey';
import PrincipleRows from '../components/PrincipleRows';
import SectionHead from '../components/SectionHead';

// The bio is one long paragraph in the data. Shown as three: where I started,
// the professional work, and what I care about.
const sentences = summary.split(/(?<=\.)\s+/);
const bio = [sentences.slice(0, 3), sentences.slice(3, 6), sentences.slice(6)].map((s) => s.join(' ')).filter(Boolean);

export default function AboutPage() {
  return (
    <div className="page-container">
      <Breadcrumbs current="About" />

      <header className="page-header">
        <h1>About</h1>
        <p className="page-header__sub">Backend and AI engineer based in {profile.location}.</p>
      </header>

      <div className="doc">
        <section>
          <SectionHead title="Path" sub="How I got here." />
          <div className="sec-body">
            <Journey />
            <div className="prose">
              {bio.map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        </section>

        <section>
          <SectionHead title="Principles" sub="How I build." />
          <div className="sec-body">
            <PrincipleRows />
          </div>
        </section>

        <section>
          <SectionHead title="Education" />
          <div className="sec-body">
            <dl className="rows">
              <div><dt>Degree</dt><dd><b>{education.degree}</b></dd></div>
              <div><dt>University</dt><dd>{education.universityFull} ({education.university})</dd></div>
              <div><dt>Years</dt><dd>{education.period}</dd></div>
              <div><dt>Grade</dt><dd>{education.gpa}</dd></div>
              <div><dt>Equivalence</dt><dd>{education.note}</dd></div>
              <div><dt>Location</dt><dd>{education.location}</dd></div>
            </dl>
          </div>
        </section>

        <section>
          <SectionHead title="Contact" />
          <div className="sec-body">
            <ContactRows />
          </div>
        </section>
      </div>
    </div>
  );
}
