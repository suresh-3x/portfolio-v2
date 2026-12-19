import { useEffect, useState } from 'react';
import { ArrowRight, CalendarDays, Clock, FileText, Github, Globe, Hourglass, Linkedin, Mail, MapPin, Plane } from 'lucide-react';
import { profile, coreStack } from '../../data/profile';
import { experienceEntries } from '../../data/experience';
import { Link } from '../../router';
import CompanyLogo from '../../components/CompanyLogo';
import Journey from '../../components/Journey';

const current = experienceEntries.find((e) => !e.end);
const gridlogic = experienceEntries.find((e) => e.id === 'gridlogic');
const [relocating, remote] = profile.relocation.split(' · ');

// Headline figures for the two right-hand cells. They mirror `points` in experience.js.
const nowStats = [
  ['10+', 'agents in production'],
  ['40 min → <2 min', 'knowledge search'],
];
const scaleStats = [
  ['5M+', 'monthly players'],
  ['10K req/s', 'at peak'],
  ['0', 'data loss'],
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

function Stats({ items }) {
  return (
    <dl className="stats">
      {items.map(([value, label]) => (
        <div key={label}>
          <dt className="stat__value">{value}</dt>
          <dd className="stat__label">{label}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function Hero() {
  const time = useMumbaiTime();

  return (
    <section className="bento" id="home">
      <div className="cell hero-intro">
        <p className="hero-status">
          <span className="dot dot--live" aria-hidden="true" />
          Available for senior backend and AI roles
        </p>

        <h1 className="hero-name">{profile.name}</h1>
        <p className="hero-lead">Backend and AI engineer. {profile.tagline}</p>

        <div className="hero-cta">
          <a className="btn btn--primary" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
            <FileText size={16} aria-hidden="true" />
            Resume
          </a>
          <a className="btn" href={profile.bookingUrl} target="_blank" rel="noopener noreferrer">
            <CalendarDays size={16} aria-hidden="true" />
            Book a call
          </a>
          <span className="hero-cta__sep" aria-hidden="true" />
          <div className="hero-cta__icons">
            <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={16} aria-hidden="true" />
            </a>
            <a className="icon-btn" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={16} aria-hidden="true" />
            </a>
            <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email">
              <Mail size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-stack">
          <p className="hero-stack__label">Core stack</p>
          <ul className="chips">
            {coreStack.map((s) => <li key={s} className="chip">{s}</li>)}
          </ul>
        </div>

        <div className="hero-facts">
          <span><MapPin size={14} aria-hidden="true" />{profile.location}</span>
          <span><Clock size={14} aria-hidden="true" />{time} IST</span>
          <span><Hourglass size={14} aria-hidden="true" />60-day notice</span>
          <span><Plane size={14} aria-hidden="true" />{relocating}</span>
          {remote && <span><Globe size={14} aria-hidden="true" />{remote}</span>}
        </div>
      </div>

      <div className="cell hero-now">
        <p className="cell__label">
          Now
          <span className="dot dot--live" aria-hidden="true" />
        </p>
        <div className="role">
          <div>
            <h2 className="role__title">{current.role}, AI platform</h2>
            <p className="role__sub">{current.company}, via {current.employer}</p>
          </div>
          <CompanyLogo logo={{ domain: current.logos[0].domain, company: current.company }} />
        </div>
        <p className="role__text">{current.intro}</p>
        <Stats items={nowStats} />
      </div>

      <div className="cell hero-scale">
        <p className="cell__label">Largest system I&apos;ve owned</p>
        <div className="role">
          <div>
            <h2 className="role__title">Wallet and payments</h2>
            <p className="role__sub">{gridlogic.company}, real-money gaming</p>
          </div>
          <CompanyLogo logo={{ domain: gridlogic.logos[0].domain, company: gridlogic.company }} />
        </div>
        <Stats items={scaleStats} />
      </div>

      <div className="cell hero-journey">
        <p className="cell__label">
          How I got here
          <Link to="/about" className="more">
            The long version <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </p>
        <Journey />
      </div>
    </section>
  );
}
