// A request path drawn as stages joined by connectors. Every stage is the same box
// with a name and a note. `gate` marks a stage that can stop the line (a circuit
// breaker, a human sign-off): its name is drawn in the accent colour.
export default function Flow({ steps, label }) {
  return (
    <ol className="flow" aria-label={label}>
      {steps.map((step, i) => (
        <li key={step.name} className={`flow__node${step.gate ? ' is-gate' : ''}`} style={{ '--i': i }}>
          <span className="flow__name">{step.name}</span>
          <span className="flow__note">{step.note}</span>
        </li>
      ))}
    </ol>
  );
}
