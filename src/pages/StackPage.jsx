import { ArrowRight } from 'lucide-react';
import { Link } from '../router';
import { primarySkillsets } from '../data/skills';
import { pages } from '../data/site';
import Breadcrumbs from '../components/Breadcrumbs';
import StackCard from '../components/StackCard';

export default function StackPage() {
  return (
    <div className="page-container">
      <Breadcrumbs current="Stack" />

      <header className="page-header">
        <h1>{pages.stack.title}</h1>
        <p className="page-header__sub">{pages.stack.sub}</p>
      </header>

      <div className="stack-grid">
        {primarySkillsets.map((g) => <StackCard key={g.title} group={g} as="h2" />)}
      </div>

      <div className="cta-band">
        <div>
          <h2>{pages.stack.ctaTitle}</h2>
          <p>{pages.stack.ctaText}</p>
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
