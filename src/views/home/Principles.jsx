import { ArrowRight } from 'lucide-react';
import { Link } from '../../router';
import PrincipleList from '../../components/PrincipleList';
import SectionHead from '../../components/SectionHead';

export default function Principles() {
  return (
    <section id="principles">
      <SectionHead title="How I build." sub="Four rules that came out of production, not a book.">
        <Link to="/about" className="more">
          About me <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </SectionHead>
      <PrincipleList />
    </section>
  );
}
