import PrincipleRows from '../../components/PrincipleRows';
import SectionHead from '../../components/SectionHead';

export default function Principles() {
  return (
    <section id="principles">
      <SectionHead title="Principles" sub="Four rules that came out of production, not a book." />
      <div className="sec-body">
        <PrincipleRows />
      </div>
    </section>
  );
}
