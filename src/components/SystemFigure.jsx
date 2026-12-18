import Flow from './Flow';

// A system's request path as a captioned figure: title on top, diagram, one note underneath.
// `no` numbers the figure when a page shows several.
export default function SystemFigure({ system: s, no, className = '' }) {
  const hasGate = s.flow.some((step) => step.gate);
  return (
    <figure className={`fig${className ? ` ${className}` : ''}`}>
      <figcaption className="fig__cap">
        {no && <span className="fig__no">Fig. {no}</span>}
        <span>{s.figTitle}</span>
      </figcaption>
      <div className="fig__body">
        <Flow steps={s.flow} label={s.figTitle} />
      </div>
      <p className="fig__note">
        {s.caption}
        {hasGate && ' Dashed stages can stop the line.'}
      </p>
    </figure>
  );
}
