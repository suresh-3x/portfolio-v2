// The left rail of a homepage section: its title, one line about it, and where to read more.
export default function SectionHead({ title, sub, children }) {
  return (
    <header className="sec-head">
      <h2 className="sec-head__title">{title}</h2>
      {sub && <p className="sec-head__sub">{sub}</p>}
      {children && <div className="sec-head__actions">{children}</div>}
    </header>
  );
}
