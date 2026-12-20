import { journey } from '../data/journey';

// The five steps from a first web page to production AI.
// A row on wide screens, a vertical timeline on phones (see .journey in site.css).
// `stacked` forces the vertical timeline, for narrow columns such as the about page.
export default function Journey({ stacked = false }) {
  return (
    <ol className={`journey${stacked ? ' journey--stacked' : ''}`} style={{ '--steps': journey.length }}>
      {journey.map((step, i) => (
        <li key={step.when} className={`journey__step${step.current ? ' is-current' : ''}`}>
          {/* the light that runs the rail: it sits in the first step and spans to the last node */}
          {i === 0 && !stacked && (
            <span className="journey__rail" aria-hidden="true">
              <span className="journey__light" />
            </span>
          )}
          {/* the ring the current node sends out when the light lands */}
          {step.current && <span className="journey__ping" aria-hidden="true" />}
          <span className="journey__when">{step.when}</span>
          <p className="journey__title">{step.title}</p>
          <span className="journey__tools">{step.learned.join(', ')}</span>
        </li>
      ))}
    </ol>
  );
}
