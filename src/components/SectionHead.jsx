// One header for every homepage section: headline on the left, quiet links on the right.
export default function SectionHead({ title, sub, children }) {
  return (
    <div className="sec-head">
      <div>
        <h2 className="sec-head__title">{title}</h2>
        {sub && <p className="sec-head__sub">{sub}</p>}
      </div>
      {children && <div className="sec-head__actions">{children}</div>}
    </div>
  );
}
