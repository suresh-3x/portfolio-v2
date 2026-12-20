import { ArrowRight, Download } from 'lucide-react';
import { experienceEntries } from '../../data/experience';
import { profile } from '../../data/profile';
import { home } from '../../data/site';
import { Link } from '../../router';
import RoleCard from '../../components/RoleCard';
import SectionHead from '../../components/SectionHead';

// Newest first. The homepage shows the top three results per role; /experience has all of them.
const roles = [...experienceEntries].sort((a, b) => b.year * 12 + b.month - (a.year * 12 + a.month));

export default function Experience() {
  return (
    <section id="experience">
      <SectionHead title={home.experience.title} sub={home.experience.sub}>
        <a className="more" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
          Resume (PDF) <Download size={14} aria-hidden="true" />
        </a>
        <Link to="/experience" className="more">
          Full history <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </SectionHead>

      <div className="xp-list">
        {roles.map((e) => <RoleCard key={e.id} entry={e} limit={3} />)}
      </div>
    </section>
  );
}
