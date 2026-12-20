import { ArrowRight } from 'lucide-react';
import { primarySkillsets } from '../../data/skills';
import { home } from '../../data/site';
import { Link } from '../../router';
import StackCard from '../../components/StackCard';
import SectionHead from '../../components/SectionHead';

export default function Stack() {
  return (
    <section id="stack">
      <SectionHead title={home.stack.title} sub={home.stack.sub}>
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
