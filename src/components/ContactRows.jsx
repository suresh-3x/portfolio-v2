import { profile } from '../data/profile';

const links = [
  { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { label: 'Calendar', value: profile.bookingLabel, href: profile.bookingUrl },
  { label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin },
  { label: 'GitHub', value: profile.githubLabel, href: profile.github },
  { label: 'Resume', value: 'PDF', href: profile.resumeUrl },
];

// Every way to reach me, as label and value rows.
export default function ContactRows() {
  return (
    <dl className="rows contact-rows">
      {links.map((l) => (
        <div key={l.label}>
          <dt>{l.label}</dt>
          <dd>
            <a className="lnk" href={l.href} target={l.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">
              {l.value}
            </a>
          </dd>
        </div>
      ))}
    </dl>
  );
}
