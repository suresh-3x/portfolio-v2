import { useState, useEffect } from 'react';
import { FileText } from 'lucide-react';
import { profile } from '../../data/profile';
import { Link } from '../../router';
import CompanyLogo from '../CompanyLogo';

// How I got here, oldest first. The type steps up with the scale of the work,
// so the page reads as a climb from a first web page to production AI.
// Facts mirror data/profile.js (summary) and data/experience.js: keep them in sync.
const chapters = [
  {
    when: 'age 13',
    text: 'First web pages, on free hosting.',
    learned: ['HTML', 'CSS', 'cPanel'],
  },
  {
    when: 'then',
    text: 'Rooted phones, custom ROMs, years inside Linux.',
    learned: ['WordPress', 'Android ROMs', 'Linux'],
  },
  {
    when: '2021',
    text: 'Founding engineer. Took a platform from 0 to 50K monthly users.',
    at: { domain: 'strideahead.io', company: 'Stride Ahead' },
    learned: ['Python', 'Django', 'AWS', 'Docker'],
  },
  {
    when: '2023',
    text: 'Payments for 5M+ monthly players, peaking at 10K req/s.',
    at: { domain: 'gridlogic.in', company: 'Gridlogic' },
    learned: ['RabbitMQ', 'PostgreSQL', 'Redis'],
  },
  {
    when: 'now',
    text: '10+ AI agents in production at T-Systems.',
    at: { domain: 'www.t-systems.com', company: 'T-Systems' },
    learned: ['Google ADK', 'RAG', 'HTTP streaming'],
    current: true,
  },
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
        <header className="hero-id">
          <h1 className="hero-name">Suresh Bhandari</h1>
          <p className="hero-lede">
            Backend and AI engineer. <span>How I got here, in five lines.</span>
          </p>
        </header>

        <ol className="hero-arc">
          {chapters.map((c, i) => (
            <li
              key={c.when}
              className={`hero-arc__step${c.current ? ' is-current' : ''}`}
              style={{ '--i': i }}
            >
              <span className="hero-arc__when mono">{c.when}</span>
              <p className="hero-arc__text">{c.text}</p>
              <div className="hero-arc__meta">
                {c.at && (
                  <span className="hero-arc__at">
                    <CompanyLogo logo={c.at} />
                    {c.at.company}
                  </span>
                )}
                <ul className="hero-arc__learned mono" aria-label="Picked up along the way">
                  {c.learned.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {c.current && (
                  <Link to="/stack" className="hero-arc__more mono">
                    full stack
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>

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
          <Link to="/about" className="hero-cta__link mono">
            The long version
          </Link>
        </div>
      </div>

      <div className="hero-foot mono">
        <span>
          <span className="hero-foot__dot" aria-hidden="true" />
          {profile.location}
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

        /* --rail is one cell of the 64px page grid, so the timeline's spine sits
           exactly on a background grid line. Text hangs off it at --hang. */
        /* --u scales the whole type ramp down on short or narrow laptop screens,
           so all five lines stay on the first screen. */
        .hero-main {
          --rail: 64px;
          --hang: 1.5rem;
          --u: clamp(0.9rem, 1.85vh, 1.125rem);
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: clamp(1rem, 4vh, 3rem) 0;
        }

        .hero-id,
        .hero-cta { padding-left: calc(var(--rail) + var(--hang)); }

        .hero-name {
          font-family: var(--font-sans);
          font-size: calc(var(--u) * 1.3);
          line-height: 1.35;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: var(--t-text);
        }
        .hero-lede {
          font-family: var(--font-sans);
          font-size: calc(var(--u) * 1.3);
          line-height: 1.35;
          letter-spacing: -0.01em;
          color: var(--t-muted);
        }
        /* second sentence wraps as a whole instead of leaving two words behind */
        .hero-lede span { display: inline-block; }

        /* ---- The arc: five steps, each set larger and heavier than the last ---- */
        .hero-arc {
          --gap: clamp(0.9rem, 2.3vh, 1.5rem);
          container-type: inline-size;
          list-style: none;
          margin: clamp(1.5rem, 4.5vh, 3rem) 0 0;
          padding: 0;
          display: grid;
          gap: var(--gap);
        }
        .hero-arc__step {
          /* --mid: distance from the top of the step to the optical middle of its first line */
          --mid: calc(var(--fs) * (var(--lh) / 2 + 0.09));
          position: relative;
          padding-left: calc(var(--rail) + var(--hang));
        }
        .hero-arc__step:nth-child(1) { --fs: calc(var(--u) * 1.05); --lh: 1.4; --w: 400; --ls: 0; --ink: var(--t-faint); }
        .hero-arc__step:nth-child(2) { --fs: calc(var(--u) * 1.3); --lh: 1.35; --w: 500; --ls: -0.01em; --ink: var(--t-muted); }
        .hero-arc__step:nth-child(3) { --fs: calc(var(--u) * 1.7); --lh: 1.25; --w: 600; --ls: -0.02em; --ink: var(--t-text-2); }
        .hero-arc__step:nth-child(4) { --fs: calc(var(--u) * 2.1); --lh: 1.15; --w: 700; --ls: -0.03em; --ink: var(--t-text); }
        .hero-arc__step:nth-child(5) { --fs: calc(var(--u) * 3.2); --lh: 1.04; --w: 800; --ls: -0.045em; --ink: var(--arc-punch, var(--t-text)); }
        @media (min-width: 1024px) {
          .hero-main { --u: clamp(0.8rem, min(1.85vh, 1.2vw), 1.125rem); }
          /* Capped by the column's own width so the last line always fits on one line.
             --arc-punch-em is that line's width in em for the current typeface. */
          .hero-arc__step:nth-child(5) {
            --fs: min(calc(var(--u) * var(--arc-punch-scale, 3.9)), calc((100cqw - var(--rail) - var(--hang)) / var(--arc-punch-em, 19.4)));
          }
        }

        .hero-arc__text {
          font-family: var(--arc-font, var(--font-sans));
          font-size: var(--fs);
          line-height: var(--lh);
          font-weight: var(--w);
          letter-spacing: var(--ls);
          color: var(--ink);
          text-wrap: balance;
        }

        .hero-arc__when {
          position: absolute;
          left: 0;
          top: var(--mid);
          width: calc(var(--rail) - 0.85rem);
          transform: translateY(-50%);
          text-align: right;
          font-size: 0.72rem;
          line-height: 1;
          color: var(--t-faint);
        }
        .hero-arc__step.is-current .hero-arc__when { color: var(--arc-now, var(--t-ok)); font-weight: 600; }

        /* spine segment: runs through this step and across the gap to the next one */
        .hero-arc__step::after {
          content: '';
          position: absolute;
          left: calc(var(--rail) - (var(--arc-spine-w, 1px) - 1px) / 2);
          top: 0;
          bottom: calc(-1 * var(--gap) - 1px);
          width: var(--arc-spine-w, 1px);
          background: var(--arc-spine, var(--t-border-3));
          transform-origin: top;
        }
        .hero-arc__step:first-child::after { top: var(--mid); }
        .hero-arc__step:last-child::after { bottom: auto; height: var(--mid); }

        /* node on the spine */
        .hero-arc__step::before {
          content: '';
          position: absolute;
          z-index: 1;
          left: calc(var(--rail) + 0.5px - var(--arc-node, 9px) / 2);
          top: calc(var(--mid) - var(--arc-node, 9px) / 2);
          width: var(--arc-node, 9px);
          height: var(--arc-node, 9px);
          box-sizing: border-box;
          border-radius: 50%;
          border: var(--arc-node-w, 1.5px) solid var(--arc-node-line, var(--t-muted));
          background: var(--arc-node-fill, var(--t-bg));
        }
        .hero-arc__step.is-current::before {
          border-color: var(--arc-now, var(--t-ok));
          background: var(--arc-now, var(--t-ok));
          box-shadow: 0 0 0 4px color-mix(in srgb, var(--arc-now, var(--t-ok)) 24%, transparent);
        }

        .hero-arc__meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.35rem 1rem;
          margin-top: 0.5rem;
          font-size: 0.72rem;
          line-height: 1.4;
          color: var(--t-faint);
        }
        .hero-arc__at {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-family: var(--font-sans);
          font-size: 0.82rem;
          font-weight: 600;
          color: var(--t-text-2);
        }
        .hero-arc__at .company-logo { width: 18px; height: 18px; border-radius: 4px; padding: 2px; font-size: 0.5rem; }
        .hero-arc__learned {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-wrap: wrap;
          gap: 0.2rem 0.9rem;
        }
        /* "+" as in a diff: what this chapter added to the stack */
        .hero-arc__learned li::before { content: '+'; margin-right: 0.15em; color: var(--arc-plus, var(--t-ok)); }
        .hero-arc__more {
          color: var(--t-text-2);
          text-decoration: underline;
          text-decoration-color: var(--t-border-3);
          text-underline-offset: 3px;
          padding: 0.6rem 0;
          margin: -0.6rem 0;
        }
        .hero-arc__more:hover { color: var(--t-accent); text-decoration-color: currentColor; }

        /* One load sequence: the spine draws from age 13 down to now, each step
           turning on as the line reaches it. Finished state lives in the rules
           above, so nothing is hidden if the animation never runs. */
        @media (prefers-reduced-motion: no-preference) {
          .hero-arc__step { animation: hero-arc-in 0.5s ease both; animation-delay: calc(var(--i) * 0.2s + 0.1s); }
          .hero-arc__step::after { animation: hero-arc-line 0.3s linear both; animation-delay: calc(var(--i) * 0.2s + 0.25s); }
          .hero-cta { animation: hero-arc-in 0.5s ease both; animation-delay: 1.15s; }
        }
        @keyframes hero-arc-in { from { opacity: 0; } }
        @keyframes hero-arc-line { from { transform: scaleY(0); } }

        .hero-cta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 0.75rem;
          margin-top: clamp(1.5rem, 4.5vh, 2.75rem);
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
        .hero-cta__link {
          margin-left: 0.5rem;
          padding: 0.7rem 0;
          font-size: 0.8rem;
          color: var(--t-muted);
          text-decoration: underline;
          text-decoration-color: var(--t-border-3);
          text-underline-offset: 4px;
        }
        .hero-cta__link:hover { color: var(--t-text); text-decoration-color: currentColor; }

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
        .hero-foot__dot {
          display: inline-block;
          width: 6px;
          height: 6px;
          margin-right: 0.6rem;
          border-radius: 50%;
          background: var(--t-ok);
          vertical-align: middle;
        }

        /* Phones: the spine moves to the content edge (still a grid line) and the
           date sits above each line, so the text keeps the full width. */
        @media (max-width: 760px) {
          [data-view="terminal"] .hero { padding-top: 56px; }
          .hero-main { --rail: 0px; --hang: 1.15rem; --u: 1rem; padding: 1.5rem 0 1.75rem; justify-content: flex-start; }
          .hero-id, .hero-cta { padding-left: 0; }
          .hero-name, .hero-lede { font-size: 1.12rem; }

          .hero-arc { --gap: 1.05rem; margin-top: 1.6rem; }
          .hero-arc__step { --mid: 0.36rem; }
          .hero-arc__step:nth-child(1) { --fs: 1rem; }
          .hero-arc__step:nth-child(2) { --fs: 1.1rem; }
          .hero-arc__step:nth-child(3) { --fs: 1.25rem; }
          .hero-arc__step:nth-child(4) { --fs: 1.5rem; }
          .hero-arc__step:nth-child(5) { --fs: clamp(1.9rem, 9vw, 2.5rem); }
          .hero-arc__text { max-width: 22em; }

          .hero-arc__when {
            position: static;
            display: block;
            width: auto;
            transform: none;
            margin-bottom: 0.3rem;
            text-align: left;
          }
          .hero-arc__meta { margin-top: 0.4rem; gap: 0.3rem 0.85rem; }

          .hero-cta { margin-top: 1.75rem; }
          .hero-cta__btn { flex: 1; justify-content: center; }
          .hero-cta__link { flex-basis: 100%; margin-left: 0; }
          .hero-foot { height: 52px; }
        }
      `}</style>
    </section>
  );
};

export default Hero;
