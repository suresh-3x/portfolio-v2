import { Link } from '../../router';
import StackTable from '../../components/StackTable';
import SectionHead from '../../components/SectionHead';

export default function Stack() {
  return (
    <section id="stack">
      <SectionHead title="Stack" sub="Only tools I would defend in an interview.">
        <Link to="/stack" className="more">Stack page</Link>
      </SectionHead>
      <div className="sec-body">
        <StackTable />
      </div>
    </section>
  );
}
