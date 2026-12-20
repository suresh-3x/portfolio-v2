import { ArrowUpRight } from 'lucide-react';
import { profile } from '../../data/profile';
import { home } from '../../data/site';

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin },
  { label: 'GitHub', value: profile.githubLabel, href: profile.github },
  { label: 'Resume', value: 'PDF', href: profile.resumeUrl },
];

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div>
        <h2 className="contact__title">{home.contact.title}</h2>
        <p className="contact__text">{home.contact.text}</p>
        <a className="btn btn--primary" href={profile.bookingUrl} target="_blank" rel="noopener noreferrer">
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
    </section>
  );
}
