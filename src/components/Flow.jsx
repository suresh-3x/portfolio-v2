// A request path drawn as boxes joined by arrows.
// `gate` marks a stage that can stop the line (a circuit breaker, a human sign-off).
// `branch` hangs the off-path outcome under a stage (a duplicate, a failure, a hold).
export default function Flow({ steps, label }) {
  return (
    <ol className={`flow${steps.length > 5 ? ' flow--dense' : ''}`} style={{ '--n': steps.length }} aria-label={label}>
      {steps.map((step) => (
        <li key={step.name} className="flow__step">
          <div className={`flow__node${step.gate ? ' is-gate' : ''}`}>
            <span className="flow__name">{step.name}</span>
            {step.note && <span className="flow__note">{step.note}</span>}
          </div>
          {step.branch && (
            <div className="flow__branch">
              <span className="flow__when">{step.branch.when}</span>
              <span className="flow__name">{step.branch.name}</span>
              <span className="flow__note">{step.branch.note}</span>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
