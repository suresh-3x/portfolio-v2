import { Link } from '../router';
import { experienceEntries } from '../data/experience';
import { impactMetrics, profile } from '../data/profile';
import Breadcrumbs from '../components/Breadcrumbs';
import RoleCard from '../components/RoleCard';
import SectionHead from '../components/SectionHead';

// Newest first, by start date: the same order as the homepage.
const roles = [...experienceEntries].sort((a, b) => b.year * 12 + b.month - (a.year * 12 + a.month));

export default function ExperiencePage() {
  return (
    <div className="page-container">
      <Breadcrumbs current="Experience" />

      <header className="page-header">
        <h1>Experience</h1>
        <p className="page-header__sub">
          Payments at 5M+ MAU, a platform built from zero, and AI agents at Deutsche Telekom. The result first, then how.
        </p>
      </header>

      <div className="doc">
        <section>
          <SectionHead title="Summary" />
          <div className="sec-body">
            <div className="project-metrics-grid" role="region" aria-label="Career impact metrics">
              {impactMetrics.map((m) => (
                <div className="metric-card" key={m.label}>
                  <div className="metric-card__value">{m.value}</div>
                  <div className="metric-card__label">{m.label}</div>
                  <div className="metric-card__note">{m.keyword}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <SectionHead title="Roles" sub="Newest first." />
          <div className="sec-body xp-list">
            {roles.map((e) => <RoleCard key={e.id} entry={e} detail as="h2" />)}
          </div>
        </section>

        <section>
          <SectionHead title="Resume" />
          <div className="sec-body">
            <p className="doc-note">
              The same history on one page, in recruiter format:{' '}
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="lnk">Resume (PDF)</a>.
              The systems behind these numbers are written up under{' '}
              <Link to="/projects" className="lnk">Projects</Link>.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
