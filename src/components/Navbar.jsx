import { useState, useEffect } from 'react';
import { useLenis } from 'lenis/react';
import { Command, Menu, X } from 'lucide-react';
import { profile } from '../data/profile';
import { useRouter } from '../router';
import ThemeSwitch from './ThemeSwitch';
import { scrollToSection } from '../utils/scrollToSection';

const NAV_ITEMS = [
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'Stack', href: '/stack' },
  { label: 'Notes', href: '/notes' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useLenis();
  const { pathname, navigate } = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    if (!menuOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [menuOpen]);

  const go = (e, item) => {
    e.preventDefault();
    setMenuOpen(false);

    const href = typeof item === 'string' ? item : item.href;

    if (href === '#home' || href === '/') {
      if (pathname === '/') {
        history.pushState(null, '', '/');
        if (lenis) lenis.scrollTo(0, { duration: 0.7 });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        navigate('/');
      }
      return;
    }

    if (href === '/#contact' || href === '#contact') {
      if (pathname === '/') {
        const el = document.querySelector('#contact');
        if (el) {
          history.pushState(null, '', '#contact');
          scrollToSection(lenis, el);
        }
      } else {
        navigate('/#contact');
      }
      return;
    }

    navigate(href);
  };

  const openPalette = () => window.dispatchEvent(new Event('open-command-palette'));

  const isActive = (item) =>
    (item.href === '/projects' && pathname.startsWith('/projects')) ||
    (item.href === '/notes' && pathname.startsWith('/notes')) ||
    item.href === pathname;

  return (
    <>
    <header className={`site-nav${scrolled ? ' is-scrolled' : ''}`}>
      <div className="site-nav__inner">
        <a className="site-nav__mark" href="/" onClick={(e) => go(e, '/')}>
          {profile.name}
        </a>

        <nav className="site-nav__links" aria-label="Pages">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={isActive(item) ? 'is-active' : ''}
              aria-current={isActive(item) ? 'page' : undefined}
              onClick={(e) => go(e, item)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-nav__actions">
          <a className="site-nav__status" href={profile.bookingUrl} target="_blank" rel="noopener noreferrer">
            <span className="dot dot--live" aria-hidden="true" />
            Available
            <span className="site-nav__status-cta">Book a call</span>
          </a>
          <button
            type="button"
            className="icon-btn site-nav__cmdk"
            onClick={openPalette}
            aria-label="Open command palette"
          >
            <Command size={13} aria-hidden="true" />
            <span>K</span>
          </button>
          <ThemeSwitch />
          <button
            type="button"
            className="icon-btn site-nav__menu"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>

      {/* Sibling of the header, not a child: the header's backdrop blur would trap a fixed element inside its own box. */}
      <div className={`site-nav__overlay${menuOpen ? ' is-open' : ''}`}>
        <div className="site-nav__overlay-head">
          <span className="site-nav__mark">{profile.name}</span>
          <button
            type="button"
            className="icon-btn site-nav__close"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <nav className="site-nav__overlay-links" aria-label="Pages">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={isActive(item) ? 'is-active' : ''}
              onClick={(e) => go(e, item)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--primary site-nav__overlay-cta" href={profile.bookingUrl} target="_blank" rel="noopener noreferrer">
          Book a call
        </a>
      </div>
    </>
  );
}
