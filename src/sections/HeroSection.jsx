import portrait from '../assets/images/profile/profile-hd.webp';
import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/common/Icon';
import { personalInfo } from '../data/personalInfo';

function Availability() {
  const [open, setOpen] = useState(false);
  const popup = useRef(null);
  const [start, end] = personalInfo.internshipWindow.split(' – ');
  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        popup.current?.querySelector('button')?.focus();
      } else if (e.type !== 'keydown' && !popup.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('focusin', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('focusin', close);
      document.removeEventListener('keydown', close);
    };
  }, [open]);
  return (
    <div className="availability" ref={popup}>
      <button
        className="availability-toggle"
        aria-expanded={open}
        aria-controls="internship-window"
        onClick={() => setOpen(!open)}
      >
        <span className="available" aria-hidden="true" />
        <span>Open to a {personalInfo.internshipDuration.replace(' weeks', '-week')} internship · {start.replace(/^\d+ /, '')} start</span>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="m3.5 6 4.5 4.5L12.5 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </button>
      <div id="internship-window" hidden={!open}>
        <div>
          <strong>Internship window</strong>
          <span>{personalInfo.internshipDuration}</span>
        </div>
        <p>
          {start} → {end}
        </p>
        <p className="muted">{personalInfo.internshipObjective}</p>
        <Link to={{ hash: '#contact' }} onClick={() => setOpen(false)}>
          <Icon name="envelope" size={17} /> Contact
        </Link>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const [first, second, ...last] = personalInfo.name.split(' ');
  return (
    <section className="hero section" aria-labelledby="hero-title" id="overview">
      <div className="hero-main">
        <p className="sr-only">Overview</p>
        <Availability />
        <h1 id="hero-title">
          {first} {second} <span>{last.join(' ')}</span>
        </h1>
        <p className="hero-role">{personalInfo.role}</p>
        <p className="hero-intro">{personalInfo.intro}</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to={{ hash: '#projects' }}>
            View projects
          </Link>
          <Link className="btn" to={{ hash: '#contact' }}>
            <Icon name="envelope" size={17} />
            Contact
          </Link>
          <div className="social-links">
            <a href={personalInfo.githubUrl} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Icon name="github" size={21} />
            </a>
            <a
              href={personalInfo.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <svg width="21" height="21" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9C2 21.3 2.7 22 3.55 22h16.9c.85 0 1.55-.7 1.55-1.55V3.55C22 2.7 21.3 2 20.45 2ZM8 19H5V9.5h3ZM6.5 8.2a1.74 1.74 0 1 1 0-3.48 1.74 1.74 0 0 1 0 3.48ZM19 19h-3v-4.64c0-1.1-.02-2.53-1.55-2.53-1.54 0-1.78 1.21-1.78 2.45V19H9.7V9.5h2.85v1.3h.04a3.1 3.1 0 0 1 2.8-1.54c3 0 3.61 1.98 3.61 4.56Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="hero-portrait">
        <div className="portrait-mat">
          <img
            className="portrait-photo"
            src={portrait}
            width="1089"
            height="1445"
            alt={`Portrait of ${personalInfo.name}`}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
