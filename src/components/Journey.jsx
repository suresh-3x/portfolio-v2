import { journey } from '../data/journey';

// The five steps from a first web page to production AI, as a table.
// `compact` folds the tools under each step (homepage); the full table gives them a column (about page).
// Each row turns into a labelled block on phones (see .tbl in site.css).
export default function Journey({ compact = false }) {
  return (
    <table className={`tbl path${compact ? ' path--compact' : ''}`}>
      <thead>
        <tr>
          <th scope="col">When</th>
          <th scope="col">What happened</th>
          {!compact && <th scope="col">Picked up</th>}
        </tr>
      </thead>
      <tbody>
        {journey.map((step) => (
          <tr key={step.when} className={`journey__step${step.current ? ' is-current' : ''}`}>
            <th scope="row" className="num">
              {step.when}
              {step.current && <span className="dot" role="img" aria-label="Current" />}
            </th>
            <td>
              {step.title}
              {compact && <span className="tbl__sub path__tools">{step.learned.join(', ')}</span>}
            </td>
            {!compact && <td className="path__tools">{step.learned.join(', ')}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
