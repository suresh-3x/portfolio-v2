import { ArrowRight } from 'lucide-react';
import { Link } from '../router';
import { primarySkillsets } from '../data/skills';
import Breadcrumbs from '../components/Breadcrumbs';
import StackCard from '../components/StackCard';

export default function StackPage() {
  return (
    <div className="page-container">
      <Breadcrumbs current="Stack" />

      <header className="page-header">
        <h1>Tools I&apos;d defend in an interview.</h1>
        <p className="page-header__sub">
          Four areas, sixteen tools. Everything here has run in production.
        </p>
      </header>

      <div className="stack-grid">
        {primarySkillsets.map((g) => <StackCard key={g.title} group={g} as="h2" />)}
      </div>

      <div className="cell cta-band">
        <div>
          <h2>See this stack in production</h2>
          <p>Case studies showing how FastAPI, Redis, RabbitMQ and Google ADK fit together.</p>
        </div>
        <div className="cta-band__actions">
          <Link to="/projects" className="btn-action btn-action--primary">
            See the projects <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
