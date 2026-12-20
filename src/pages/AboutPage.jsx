import { profile, summary, education } from '../data/profile';
import { pages } from '../data/site';
import Breadcrumbs from '../components/Breadcrumbs';
import Journey from '../components/Journey';
import PrincipleList from '../components/PrincipleList';

// The bio is one long paragraph in the data. Shown as three: where I started,
// the professional work, and what I care about.
const sentences = summary.split(/(?<=\.)\s+/);
const bio = [sentences.slice(0, 3), sentences.slice(3, 6), sentences.slice(6)].map((part) => part.join(' ')).filter(Boolean);

export default function AboutPage() {
  return (
    <div className="page-container">
      <Breadcrumbs current="About" />

      <header className="page-header">
        <h1>{pages.about.title}</h1>
        <p className="page-header__sub">
          {profile.title} based in {profile.location}.
        </p>
      </header>

      <div className="project-detail-grid">
        <div className="detail-main">
          <section className="detail-section">
            <h2>How I got here</h2>
            <Journey stacked />
            {bio.map((p) => <p key={p}>{p}</p>)}
          </section>

          <section className="detail-section">
            <h2>How I build</h2>
            <PrincipleList className="about-principles" />
          </section>

          <section className="detail-section">
            <h2>Education</h2>
            <div className="edu">
              <div>
                <h3 className="edu__degree">{education.degree}</h3>
                <p className="edu__school">{education.universityFull} ({education.university})</p>
              </div>
              <span className="edu__when">{education.period}</span>
            </div>
            <div className="edu__facts">
              <span>{education.gpa}</span>
              {education.note && <span>{education.note}</span>}
              <span>{education.location}</span>
            </div>
          </section>
        </div>

        <aside className="detail-sidebar">
          <div className="sidebar-box">
            <h3>Get in touch</h3>
            <div className="action-links">
              <a href={profile.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-action btn-action--primary">
                Book a call
              </a>
              <a href={`mailto:${profile.email}`} className="btn-action">{profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-action">LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-action">GitHub</a>
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-action">Resume (PDF)</a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
