// A request path drawn as stages joined by connectors.
// `gate` marks a stage that can stop the line (a circuit breaker, a human sign-off).
export default function Flow({ steps, label }) {
  return (
    <ol className={`flow${steps.length > 5 ? ' flow--dense' : ''}`} aria-label={label}>
      {steps.map((step, i) => (
        <li key={step.name} className={`flow__node${step.gate ? ' is-gate' : ''}`} style={{ '--i': i }}>
          <span className="flow__name">{step.name}</span>
          {step.note && <span className="flow__note">{step.note}</span>}
        </li>
      ))}
    </ol>
  );
}
