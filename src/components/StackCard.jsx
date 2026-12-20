// One skill area as an open block: what it is for, the tools, and where each was proven.
export default function StackCard({ group: g, as = 'h3' }) {
  const Heading = as;
  return (
    <article className="stack-card">
      <Heading className="stack-card__title">{g.title}</Heading>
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
