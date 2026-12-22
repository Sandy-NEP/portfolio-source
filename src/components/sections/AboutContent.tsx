'use client';

import { useEffect, useState } from 'react';
import GlowCursor from '@/components/effects/GlowCursor';
import { useTheme } from '@/context/ThemeContext';
import {
  DEVELOPMENT_TOOLS,
  OWNER,
  SOCIAL_LINKS,
  TECHNICAL_SKILLS,
  TIMELINE_ITEMS,
} from '@/data/portfolio';
import './AboutContent.css';

type TimelineFilter = 'all' | 'academic' | 'professional';

const TOC_SECTIONS = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'education', label: 'Learning & Education' },
  { id: 'skills', label: 'Technical Skills' },
  { id: 'tools', label: 'Development Tools' },
] as const;

function SocialIcon({ label }: { label: string }) {
  switch (label.toLowerCase()) {
    case 'email':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    case 'facebook':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
        </svg>
      );
    default:
      return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
  }
}

function CalendarIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" />
      <path d="M16 2v4M8 2v4M3 10h18" />
    </svg>
  );
}

function CapIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <path d="m22 10-10-5L2 10l10 5 10-5Z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

function BriefcaseIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    </svg>
  );
}

export default function AboutContent() {
  const { colors, mode } = useTheme();
  const [filter, setFilter] = useState<TimelineFilter>('all');
  const [activeSection, setActiveSection] = useState<string>('introduction');
  const [clockText, setClockText] = useState<string>('');
  const [resumeOpen, setResumeOpen] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      })
        .format(new Date())
        .toLowerCase();
      setClockText(formatted);
    };

    updateClock();
    const interval = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const sections = TOC_SECTIONS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!resumeOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setResumeOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [resumeOpen]);

  const filteredTimeline = TIMELINE_ITEMS.filter((item) => filter === 'all' || item.category === filter);

  return (
    <main className="about-page">
      <div className="about-corner about-corner--left">{OWNER.location}</div>
      {clockText && <div className="about-corner about-corner--right">{clockText}</div>}

      <aside className="about-toc" aria-label="About sections">
        {TOC_SECTIONS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`about-toc__link${activeSection === item.id ? ' about-toc__link--active' : ''}`}
          >
            <span className="about-toc__dash" aria-hidden="true" />
            <span>{item.label}</span>
          </a>
        ))}
      </aside>

      <GlowCursor
        color={colors.glowColor}
        theme={mode}
        intensity={0.75}
        glow={0.75}
        style={{ height: 'auto', minHeight: '100vh' }}
      >
        <div className="about-shell">
          <header className="about-hero">
            <div className="about-profile">
              <div className="about-avatar-wrap">
                <div className="about-avatar-ring" aria-hidden="true" />
                <div className="about-avatar">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={OWNER.demoImage} alt={OWNER.demoImageAlt} width={184} height={184} />
                </div>
              </div>

              <div className="about-location">
                <span className="about-location__icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </span>
                <span>{OWNER.location}</span>
              </div>

              <div className="about-languages">
                {OWNER.languages.map((lang) => (
                  <span key={lang} className="about-pill-badge">
                    {lang}
                  </span>
                ))}
              </div>
            </div>

            <div className="about-bio" id="introduction">
              <button type="button" className="about-resume-btn" onClick={() => setResumeOpen(true)}>
                View resume
              </button>

              <h1 className="about-name">{OWNER.name}</h1>
              <p className="about-subtitle">{OWNER.subtitle}</p>

              <div className="about-socials">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    className="about-social-pill"
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noreferrer' : undefined}
                  >
                    <SocialIcon label={link.label} />
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>

              <div className="about-intro">
                {OWNER.introductionParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </header>

          <section id="education" className="about-section" aria-labelledby="education-heading">
            <h2 id="education-heading" className="about-section__heading">
              <span className="about-section__icon">
                <CalendarIcon size={24} />
              </span>
              <span>Learning &amp; Education</span>
            </h2>

            <div className="timeline-filters" role="group" aria-label="Filter experience and education">
              <button
                type="button"
                className={`timeline-filter${filter === 'all' ? ' timeline-filter--active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              <button
                type="button"
                className={`timeline-filter${filter === 'academic' ? ' timeline-filter--active' : ''}`}
                onClick={() => setFilter('academic')}
              >
                <CapIcon size={14} />
                <span>Academic</span>
              </button>
              <button
                type="button"
                className={`timeline-filter${filter === 'professional' ? ' timeline-filter--active' : ''}`}
                onClick={() => setFilter('professional')}
              >
                <BriefcaseIcon size={14} />
                <span>Professional</span>
              </button>
            </div>

            <div className="timeline">
              {filteredTimeline.map((item) => (
                <article key={item.id} className="timeline-item">
                  <div className="timeline-item__marker" aria-hidden="true">
                    {item.category === 'academic' ? <CapIcon size={12} /> : <BriefcaseIcon size={12} />}
                  </div>
                  <div className="timeline-item__top">
                    <h3 className="timeline-item__title">{item.title}</h3>
                    <span className="timeline-item__period">
                      <CalendarIcon size={13} />
                      <span>{item.period}</span>
                    </span>
                  </div>
                  <p className="timeline-item__subtitle">{item.subtitle}</p>
                  <ul className="timeline-item__bullets">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          <section id="skills" className="about-section" aria-labelledby="skills-heading">
            <h2 id="skills-heading" className="about-section__heading">
              <span className="about-section__icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
                </svg>
              </span>
              <span>Technical Skills</span>
            </h2>
            <div className="about-chips">
              {TECHNICAL_SKILLS.map((skill) => (
                <span key={skill} className="about-chip">
                  {skill}
                </span>
              ))}
            </div>
          </section>

          <section id="tools" className="about-section" aria-labelledby="tools-heading">
            <h2 id="tools-heading" className="about-section__heading">
              <span className="about-section__icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
              </span>
              <span>Development Tools</span>
            </h2>
            <div className="about-chips">
              {DEVELOPMENT_TOOLS.map((tool) => (
                <span key={tool} className="about-chip">
                  {tool}
                </span>
              ))}
            </div>
          </section>
        </div>
      </GlowCursor>

      {resumeOpen && (
        <div
          className="resume-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) setResumeOpen(false);
          }}
        >
          <div className="resume-modal">
            <div className="resume-modal__header">
              <div>
                <h2 id="resume-modal-title" style={{ margin: 0 }}>
                  {OWNER.name}
                </h2>
                <p style={{ marginTop: 4 }}>{OWNER.subtitle}</p>
              </div>
              <div className="resume-modal__actions">
                <button type="button" className="resume-modal__btn" onClick={() => window.print()}>
                  Print
                </button>
                <button type="button" className="resume-modal__btn" onClick={() => setResumeOpen(false)}>
                  Close
                </button>
              </div>
            </div>

            <div className="resume-modal__section">
              <h3>Profile</h3>
              <p>{OWNER.introductionParagraphs[0]}</p>
            </div>

            <div className="resume-modal__section">
              <h3>Experience &amp; Studies</h3>
              {TIMELINE_ITEMS.map((item) => (
                <div key={item.id} style={{ marginBottom: 12 }}>
                  <strong>{item.title}</strong> — <span style={{ color: 'var(--mute)' }}>{item.subtitle}</span>
                </div>
              ))}
            </div>

            <div className="resume-modal__section">
              <h3>Technical Skills</h3>
              <p>{TECHNICAL_SKILLS.join(' · ')}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
