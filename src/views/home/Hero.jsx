import { profile, coreStack, summary } from '../../data/profile';
import { Link } from '../../router';
import Journey from '../../components/Journey';

const relocation = profile.relocation.replace(' · ', ', ');
// The one sentence of the bio that says what I care about.
const [cares = ''] = summary.match(/I care about[^.]*\./) || [];

// Who I am, what I work with and what I am open to on the left; how I got here, as a table, on the right.
export default function Hero() {
  return (
    <section className="hero" id="home">
      <div>
        <h1 className="hero-name">{profile.name}</h1>
        <p className="hero-role">Backend and AI engineer, {profile.location}</p>
        <p className="hero-lead">{profile.tagline}</p>
        {cares && <p className="hero-lead">{cares}</p>}
        <div className="hero-links">
          <span>
            <a className="btn btn--primary" href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">Resume (PDF)</a>
            <a className="btn" href={profile.bookingUrl} target="_blank" rel="noopener noreferrer">Book a call</a>
          </span>
          <span>
            <a className="lnk" href={`mailto:${profile.email}`}>Email</a>
            <a className="lnk" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="lnk" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </span>
        </div>
        <dl className="rows hero-facts">
          <div>
            <dt>Core stack</dt>
            <dd>{coreStack.join(', ')}</dd>
          </div>
          <div>
            <dt>Open to</dt>
            <dd>Senior backend and AI roles. 60-day notice. {relocation}.</dd>
          </div>
        </dl>
      </div>

      <div className="hero-side">
        <div className="hero-side__head">
          <h2>How I got here</h2>
          <Link to="/about" className="more">The long version</Link>
        </div>
        <Journey compact />
      </div>
    </section>
  );
}
