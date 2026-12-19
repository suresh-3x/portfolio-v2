import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { profile } from '../../data/profile';

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin },
  { label: 'GitHub', value: profile.githubLabel, href: profile.github },
  { label: 'Resume', value: 'PDF', href: profile.resumeUrl },
];

export default function Contact() {
  return (
    <section id="contact">
      <div className="cell contact">
        <div>
          <h2 className="contact__title">Let&apos;s talk.</h2>
          <p className="contact__text">Open to senior backend and AI roles, and to consulting.</p>
          <a className="btn btn--primary" href={profile.bookingUrl} target="_blank" rel="noopener noreferrer">
            <CalendarDays size={16} aria-hidden="true" />
            Book a call
          </a>
        </div>
        <ul className="contact__links">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target={l.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">
                <span>{l.label}</span>
                <span>{l.value}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
