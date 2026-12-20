import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { profile, coreStack } from '../../data/profile';
import { experienceEntries } from '../../data/experience';
import { home } from '../../data/site';
import { Link } from '../../router';
import Journey from '../../components/Journey';

const current = experienceEntries.find((e) => !e.end);
const relocation = profile.relocation.replace(' · ', ', ');
// Copy and headline figures for the hero come from content/home.json.
const { hero } = home;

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

function Stats({ items }) {
  return (
    <dl className="stats">
      {items.map(({ value, label }) => (
        <div key={label}>
          <dt className="stat__value">{value}</dt>
          <dd className="stat__label">{label}</dd>
        </div>
      ))}
    </dl>
  );
}

// The top of the homepage: the name across the full grid, one sentence and two actions,
// the story from age 13 to now, then two cells of proof.
export default function Hero() {
  const time = useMumbaiTime();

  return (
    <section className="hero" id="home">
      <div className="hero-top">
        <div className="hero-bar">
          <p className="hero-status">
            <span className="dot dot--live" aria-hidden="true" />
            {hero.status}
          </p>
          <p className="hero-where">{profile.location}, {time} IST</p>
        </div>

        <h1 className="hero-name">{profile.name}</h1>

        <div className="hero-row">
          <p className="hero-lead">{hero.leadPrefix} {profile.tagline}</p>
          <div className="hero-actions">
            <div className="hero-cta">
              <a className="btn btn--primary" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">Resume</a>
              <a className="btn" href={profile.bookingUrl} target="_blank" rel="noopener noreferrer">Book a call</a>
            </div>
            <p className="hero-links">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={`mailto:${profile.email}`}>Email</a>
            </p>
          </div>
        </div>
      </div>

      <div className="hero-journey">
        <p className="cell__label">
          {hero.journeyLabel}
          <Link to="/about" className="more">
            {hero.journeyLink} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </p>
        <Journey />
      </div>

      <div className="hero-proof">
        <div className="cell hero-now">
          <p className="cell__label">{hero.now.label}</p>
          <h2 className="role__title">{current.role}, {hero.now.titleSuffix}</h2>
          <p className="role__sub">{current.company}, via {current.employer}</p>
          <Stats items={hero.now.stats} />
        </div>

        <div className="cell hero-scale">
          <p className="cell__label">{hero.largest.label}</p>
          <h2 className="role__title">{hero.largest.title}</h2>
          <p className="role__sub">{hero.largest.sub}</p>
          <Stats items={hero.largest.stats} />
        </div>
      </div>

      {/* two halves that sit under the two cells: stack on the left, availability on the right */}
      <div className="hero-meta">
        <dl>
          <div>
            <dt>Core stack</dt>
            <dd>{coreStack.join(', ')}</dd>
          </div>
        </dl>
        <dl>
          <div>
            <dt>Notice</dt>
            <dd>{hero.notice}</dd>
          </div>
          <div>
            <dt>Relocating to</dt>
            <dd>{relocation.replace(/^Relocating to /, '')}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
