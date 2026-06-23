import { useScrollReveal } from '../hooks/useScrollReveal';
import './Contact.css';

export default function Contact() {
  const sectionRef = useScrollReveal();

  return (
    <section className="contact section-spacing" id="contact" ref={sectionRef}>
      <div className="container">
        <div className="contact__inner">
          <h2 className="contact__heading reveal">Let&rsquo;s work together</h2>
          <p className="contact__subtext reveal">
            Available for Shopify development work, freelance projects, or 
            full-stack collaboration.
          </p>

          <div className="reveal">
            <a
              href="mailto:gurudayaluday2003@gmail.com"
              className="contact__email-link"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              gurudayaluday2003@gmail.com
            </a>

            <span className="contact__phone">
              <a href="tel:+918825982567">+91 8825982567</a>
            </span>
          </div>

          <div className="contact__secondary reveal">
            <a
              href="https://github.com/Gurudayal-Udayakumar"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__secondary-link"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
              github.com/Gurudayal-Udayakumar
            </a>
            <a
              href="https://www.linkedin.com/in/gurudayal-u-6a4481264"
              target="_blank"
              rel="noopener noreferrer"
              className="contact__secondary-link"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              linkedin.com/in/gurudayal-u
            </a>
          </div>

          <div className="contact__footer reveal">
            {'// end'}
          </div>
        </div>
      </div>
    </section>
  );
}
