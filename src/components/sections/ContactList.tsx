import { SOCIAL_LINKS } from '@/data/portfolio';

export default function ContactList() {
  return (
    <main className="wrap">
      <h1>Get in touch</h1>
      <p>Email is a good place to start. You can also find me here.</p>
      <div style={{ marginTop: '1.5rem' }}>
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.label}
            className="row"
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noreferrer' : undefined}
          >
            <b>{link.label}</b>
            <span>{link.value}</span>
          </a>
        ))}
      </div>
    </main>
  );
}
