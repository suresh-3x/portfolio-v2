import { ArrowUp } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { Link } from '../router/Router';
import { profile } from '../data/profile';

export default function Footer() {
  const lenis = useLenis();
  const scrollToTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 0.9 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">&copy; {new Date().getFullYear()} {profile.name}</div>
        <nav className="site-footer__links" aria-label="Pages">
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/experience">Experience</Link>
          <Link to="/stack">Stack</Link>
          <Link to="/notes">Notes</Link>
        </nav>
        <div className="site-footer__right site-footer__links">
          <a href={profile.bookingUrl} target="_blank" rel="noopener noreferrer">Book a call</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <button type="button" onClick={scrollToTop} className="icon-btn site-footer__top" aria-label="Scroll to top">
            <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
        <p className="site-footer__hint">
          Press <kbd>Ctrl</kbd> or <kbd>Cmd</kbd> + <kbd>K</kbd> to jump to any page, project or note.
        </p>
      </div>
    </footer>
  );
}
