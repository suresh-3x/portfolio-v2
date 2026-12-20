import { ArrowRight } from 'lucide-react';
import { primarySkillsets } from '../../data/skills';
import { Link } from '../../router';
import StackCard from '../../components/StackCard';
import SectionHead from '../../components/SectionHead';

export default function Stack() {
  return (
    <section id="stack">
      <SectionHead title="Tools I'd defend in an interview." sub="Four areas. Everything here has run in production.">
        <Link to="/stack" className="more">
          Full stack <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </SectionHead>

      <div className="stack-grid">
        {primarySkillsets.map((g) => <StackCard key={g.title} group={g} />)}
      </div>
    </section>
  );
}
