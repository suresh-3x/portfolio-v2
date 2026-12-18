// One role as a ruled row: when and where on the left, what changed on the right.
// `limit` caps the results shown (homepage); `detail` adds the employer line and site link (/experience).
export default function RoleCard({ entry: e, limit, detail = false, as = 'h3' }) {
  const Heading = as;
  const points = limit ? e.points.slice(0, limit) : e.points;
  return (
    <article className="xp-role">
      <div>
        <p className="xp-role__when">{e.period}</p>
        <p className="xp-role__co">
          {e.company}
          {!e.end && <span className="dot" role="img" aria-label="Current role" />}
        </p>
        <Heading className="xp-role__title">{e.role}</Heading>
        <p className="xp-role__meta">{e.meta.replace(' · ', ', ')}</p>
      </div>
      <div>
        <p className="xp-role__intro">{e.intro}</p>
        <dl className="xp-points">
          {points.map(([k, v]) => (
            <div key={k} className="xp-point">
              <dt>{k.replace(/:$/, '')}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="xp-role__stack">{e.tags.join(', ')}</p>
        {detail && (
          <p className="xp-role__foot">
            <span>{e.companyLine.replace(' · ', ', ')}</span>
            {e.website && (
              <a className="lnk" href={e.website} target="_blank" rel="noopener noreferrer">
                {e.company} website
              </a>
            )}
          </p>
        )}
      </div>
    </article>
  );
}
