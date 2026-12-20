import { ArrowRight } from 'lucide-react';
import { Link } from '../router';
import { experienceEntries } from '../data/experience';
import { impactMetrics, profile } from '../data/profile';
import Breadcrumbs from '../components/Breadcrumbs';
import RoleCard from '../components/RoleCard';

// Newest first by start date, the same order as the homepage.
const roles = [...experienceEntries].sort((a, b) => b.year * 12 + b.month - (a.year * 12 + a.month));

export default function ExperiencePage() {
  return (
    <div className="page-container">
      <Breadcrumbs current="Experience" />

      <header className="page-header">
        <h1>Five years of owning production.</h1>
        <p className="page-header__sub">
          Payments at 5M+ MAU, a platform built from zero, and AI agents at Deutsche Telekom. Metric first, details after.
        </p>
      </header>

      <div className="project-metrics-grid" role="region" aria-label="Career impact metrics">
        {impactMetrics.map((m) => (
          <div className="metric-card" key={m.label}>
            <div className="metric-card__value">{m.value}</div>
            <div className="metric-card__label">{m.label}</div>
            <div className="metric-card__note">{m.keyword}</div>
          </div>
        ))}
      </div>

      <div className="xp-list">
        {roles.map((e) => <RoleCard key={e.id} entry={e} detail as="h2" />)}
      </div>

      <div className="cta-band">
        <div>
          <h2>Want the one-page version?</h2>
          <p>Same story, recruiter format.</p>
        </div>
        <div className="cta-band__actions">
          <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="btn-action btn-action--primary">
            Download resume (PDF)
          </a>
          <Link to="/projects" className="btn-action">
            See projects <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
