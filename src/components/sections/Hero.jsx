import { useState, useEffect } from 'react';
import { FileText } from 'lucide-react';
import { profile } from '../../data/profile';
import CompanyLogo from '../CompanyLogo';

const shippedAt = [
  { domain: 'www.t-systems.com', company: 'T-Systems', sub: 'Deutsche Telekom · AI platform', href: 'https://www.t-systems.com' },
  { domain: 'gridlogic.in', company: 'Gridlogic', sub: 'Real-money gaming · 5M+ MAU', href: 'https://gridlogic.in' },
  { domain: 'strideahead.io', company: 'Stride Ahead', sub: 'Founding engineer · 0 to 50K MAU', href: 'https://strideahead.io' },
];

// Local time in Mumbai, refreshed every 30s.
function useMumbaiTime() {
  const fmt = () =>
    new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' });
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const Hero = () => {
  const time = useMumbaiTime();

  return (
    <section className="hero" id="home">
      <div className="hero-main">
        <div className="hero-copy">
        <div className="hero-pill mono">10K req/s · 5M+ players · 10+ AI agents in prod</div>
        <h1 className="hero-headline">
          I build backend systems that <span className="hero-accent">don&apos;t break</span> under real load.
        </h1>
        <p className="hero-intro">
          Backend &amp; AI engineer — five years keeping things running for real people: a gaming
          platform at 5M+ monthly players, and now 10+ AI agents in production at T-Systems.
        </p>
        <div className="hero-cta">
          <a
            className="hero-cta__btn hero-cta__btn--primary mono"
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FileText size={15} aria-hidden="true" />
            Resume
          </a>
          <a className="hero-cta__btn mono" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
        </div>
        </div>

        <ul className="hero-logos" aria-label="Where I've shipped">
          {shippedAt.map((l) => (
            <li key={l.company}>
              <CompanyLogo logo={l} />
              <span>
                <strong>{l.company}</strong>
                <span className="mono">{l.sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="hero-foot mono">
        <span>
          <span className="hero-foot__dot" aria-hidden="true" />
          Backend engineer at T-Systems
        </span>
        <span>{time} IST</span>
      </div>

      <style>{`
        [data-view="terminal"] .hero {
          min-height: calc(100svh - var(--strip-h, 0px));
          display: flex;
          flex-direction: column;
          padding-top: 72px;
        }


        .hero-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: clamp(1rem, 5vh, 3rem) 0;
        }

        .hero-copy { min-width: 0; }

        .hero-logos {
          list-style: none;
          margin: clamp(2.5rem, 6vh, 3.5rem) 0 0;
          padding: 1.25rem 0 0;
          border-top: 1px solid var(--t-border);
          display: flex;
          flex-wrap: wrap;
          gap: 1rem 2rem;
        }
        .hero-logos li { display: flex; align-items: center; gap: 0.75rem; }
        .hero-logos .company-logo { width: 28px; height: 28px; border-radius: 6px; }
        .hero-logos strong { display: block; font-family: var(--font-sans); font-size: 0.95rem; color: var(--t-text); }
        .hero-logos .mono { font-size: 0.72rem; color: var(--t-faint); }

        @media (min-width: 1024px) {
          .hero-main {
            display: grid;
            grid-template-columns: 1fr auto;
            align-items: center;
            gap: 4rem;
          }
          .hero-logos {
            margin: 0;
            padding: 0 0 0 2rem;
            border-top: 0;
            border-left: 1px solid var(--t-border);
            flex-direction: column;
            gap: 1.75rem;
          }
        }

        .hero-pill {
          display: inline-flex;
          align-items: center;
          width: fit-content;
          padding: 0.4rem 0.85rem;
          border-radius: 999px;
          border: 1px solid var(--t-accent);
          background: var(--t-accent-dim);
          color: var(--t-accent);
          font-size: 0.72rem;
          letter-spacing: 0.01em;
        }

        .hero-headline {
          margin-top: clamp(1rem, 2.5vh, 1.5rem);
          max-width: 20ch;
          font-family: var(--font-sans);
          font-size: clamp(2.1rem, min(4.6vw, 7.5vh), 4rem);
          line-height: 1.12;
          font-weight: 800;
          letter-spacing: -0.03em;
          color: var(--t-text);
        }
        .hero-accent { color: var(--t-accent); }

        .hero-intro {
          margin-top: clamp(1.5rem, 3.5vh, 2rem);
          max-width: 34ch;
          font-family: var(--font-sans);
          font-size: clamp(1.1rem, 1.8vw, 1.4rem);
          line-height: 1.55;
          color: var(--t-muted);
        }

        .hero-cta {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-top: clamp(2rem, 5vh, 3rem);
        }
        .hero-cta__btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.7rem 1.15rem;
          border: 1px solid var(--t-border);
          border-radius: 6px;
          background: var(--t-panel);
          color: var(--t-text);
          font-size: 0.85rem;
          font-weight: 600;
          transition: opacity 0.15s ease, border-color 0.15s ease;
        }
        .hero-cta__btn:hover { border-color: var(--t-muted); }
        .hero-cta__btn--primary {
          background: var(--t-accent);
          border-color: var(--t-accent);
          color: var(--t-on-accent);
        }
        .hero-cta__btn--primary:hover { opacity: 0.88; border-color: var(--t-accent); }

        .hero-foot {
          height: 64px;
          box-sizing: border-box;
          align-items: center;
          display: flex;
          flex-wrap: nowrap;
          white-space: nowrap;
          justify-content: space-between;
          gap: 0.5rem 2rem;
          padding: 0;
          border-top: 1px solid var(--t-border);
          font-size: 0.75rem;
          color: var(--t-faint);
        }
        /* Phones: name, pitch, buttons, logos and foot all on the first screen */
        @media (max-width: 760px) {
          [data-view="terminal"] .hero { padding-top: 56px; }
          .hero-main { padding: 1.5rem 0; justify-content: space-evenly; }
          .hero-headline { font-size: clamp(1.9rem, 7.5vw, 2.6rem); max-width: 16ch; }
          .hero-intro { margin-top: 1rem; font-size: 1.02rem; line-height: 1.5; }
          .hero-cta { margin-top: 1.5rem; }
          .hero-cta__btn { flex: 1; justify-content: center; }
          .hero-logos { margin-top: 1.75rem; padding-top: 1.1rem; gap: 0.85rem; flex-direction: column; }
          .hero-logos .company-logo { width: 24px; height: 24px; }
          .hero-foot { height: 52px; }
        }
        /* short phones (SE-class): logos collapse to one row of names */
        @media (max-width: 760px) and (max-height: 720px) {
          .hero-logos { flex-direction: row; flex-wrap: nowrap; justify-content: space-between; gap: 0.5rem; }
          .hero-logos .company-logo { width: 20px; height: 20px; }
          .hero-logos .mono { display: none; }
          .hero-logos strong { font-size: 0.8rem; white-space: nowrap; }
          .hero-logos li { gap: 0.45rem; }
        }
        .hero-foot__dot {
          display: inline-block;
          width: 6px;
          height: 6px;
          margin-right: 0.6rem;
          border-radius: 50%;
          background: var(--t-ok);
          vertical-align: middle;
        }
      `}</style>
    </section>
  );
};

export default Hero;
