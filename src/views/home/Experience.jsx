import { experienceEntries } from '../../data/experience';
import { profile } from '../../data/profile';
import { Link } from '../../router';
import RoleCard from '../../components/RoleCard';
import SectionHead from '../../components/SectionHead';

// Newest first. The homepage shows the top three results per role; /experience has all of them.
const roles = [...experienceEntries].sort((a, b) => b.year * 12 + b.month - (a.year * 12 + a.month));

export default function Experience() {
  return (
    <section id="experience">
      <SectionHead title="Experience" sub="Three companies in five years. The result first, then how.">
        <Link to="/experience" className="more">Full history</Link>
        <a className="more" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">Resume (PDF)</a>
      </SectionHead>
      <div className="sec-body xp-list">
        {roles.map((e) => <RoleCard key={e.id} entry={e} limit={3} />)}
      </div>
    </section>
  );
}
