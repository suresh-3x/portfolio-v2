import { Brain, Cloud, Database, Server } from 'lucide-react';

const ICONS = { server: Server, database: Database, brain: Brain, cloud: Cloud };

// One skill area: what it is for, the tools, and where each was proven.
export default function StackCard({ group: g, as = 'h3' }) {
  const Heading = as;
  const Icon = ICONS[g.icon] || Server;
  return (
    <article className="cell stack-card">
      <div className="stack-card__head">
        <span className="stack-card__icon" aria-hidden="true"><Icon size={18} /></span>
        <Heading className="stack-card__title">{g.title}</Heading>
      </div>
      <p className="stack-card__sum">{g.summary}</p>
      <ul className="chips" aria-label={`${g.title} tools`}>
        {g.skills.map((s) => <li key={s} className="chip">{s}</li>)}
      </ul>
      <ul className="stack-card__proof" aria-label="Used for">
        {g.highlights.map((h) => <li key={h}>{h}</li>)}
      </ul>
    </article>
  );
}
