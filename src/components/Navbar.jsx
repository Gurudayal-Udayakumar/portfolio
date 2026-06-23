import { useState, useEffect } from 'react';
import './Navbar.css';

const NAV_ITEMS = [
  { label: 'Shopify', href: '#shopify' },
  { label: 'Full Stack', href: '#mern' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll spy
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.3, rootMargin: `-${56}px 0px -50% 0px` }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="navbar__inner">
        <a href="#hero" className="navbar__logo">guru<span className="accent">.</span>dev</a>
        <div className="navbar__links">
          {NAV_ITEMS.map(({ label, href }) => (
            <div key={href} style={{ display: 'contents' }}>
              <a
                href={href}
                className={`navbar__link${activeSection === href ? ' active' : ''}`}
              >
                {label}
              </a>
              {label === 'Skills' && <span className="navbar__sep" />}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
