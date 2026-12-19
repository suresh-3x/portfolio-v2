import { ArrowRight, CalendarDays, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from '../router';
import { profile, summary, education } from '../data/profile';
import { principles } from '../data/principles';
import Breadcrumbs from '../components/Breadcrumbs';
import Journey from '../components/Journey';

export default function AboutPage() {
  return (
    <div className="page-container">
      <Breadcrumbs current="About" />

      <header className="page-header">
        <h1>About me.</h1>
        <p className="page-header__sub">
          {profile.title} based in {profile.location}.
        </p>
      </header>

      <div className="project-detail-grid">
        <div className="detail-main">
          <section className="detail-section">
            <h2>How I got here</h2>
            <div className="cell">
              <Journey stacked />
            </div>
            <p>{summary}</p>
          </section>

          <section className="detail-section">
            <h2>How I build</h2>
            <div className="about-principles">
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

          <section className="detail-section">
            <h2>Education</h2>
            <div className="cell">
              <div className="edu">
                <div>
                  <h3 className="edu__degree">{education.degree}</h3>
                  <p className="edu__school">{education.universityFull} ({education.university})</p>
                </div>
                <span className="edu__when">{education.period}</span>
              </div>
              <div className="edu__facts">
                <span className="chip">{education.gpa}</span>
                <span>{education.note}</span>
                <span>{education.location}</span>
              </div>
            </div>
          </section>
        </div>

        <aside className="detail-sidebar">
          <div className="sidebar-box">
            <h3>Get in touch</h3>
            <div className="action-links">
              <a href={profile.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-action btn-action--primary">
                <CalendarDays size={15} aria-hidden="true" /> Book a call
              </a>
              <a href={`mailto:${profile.email}`} className="btn-action">
                <Mail size={15} aria-hidden="true" /> {profile.email}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-action">
                <Linkedin size={15} aria-hidden="true" /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-action">
                <Github size={15} aria-hidden="true" /> GitHub
              </a>
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-action">
                <FileText size={15} aria-hidden="true" /> Resume (PDF)
              </a>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
