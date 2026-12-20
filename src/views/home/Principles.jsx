import { ArrowRight } from 'lucide-react';
import { Link } from '../../router';
import PrincipleList from '../../components/PrincipleList';
import { home } from '../../data/site';
import SectionHead from '../../components/SectionHead';

export default function Principles() {
  return (
    <section id="principles">
      <SectionHead title={home.principles.title} sub={home.principles.sub}>
        <Link to="/about" className="more">
          About me <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </SectionHead>
      <PrincipleList />
    </section>
  );
}
