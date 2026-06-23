import { useScrollReveal } from '../hooks/useScrollReveal';
import './MernProject.css';

const STACK = ['React (Vite)', 'Node/Express', 'MongoDB', 'Vercel', 'Render'];

export default function MernProject() {
  const sectionRef = useScrollReveal();

  return (
    <section className="mern section-spacing" id="mern" ref={sectionRef}>
      <div className="container">
        <p className="mern__label reveal">Independent work</p>

        <div className="mern__card-wrapper">
          <div className="mern__card reveal">
            <div className="mern__card-inner">
              <div className="mern__content">
                <span className="mern__annotation">a real store, not a demo</span>
                <h3 className="mern__title">Supreme Chappathi</h3>
                <p className="mern__description">
                  A full-stack MERN e-commerce store for a local food business
                  — currently pre-launch, being populated with the real product 
                  catalog. Real order flow: order numbers generate on save, 
                  delivery branches into bus route, direct delivery, or pickup, 
                  each with its own validation. Customers track orders by number. 
                  Separate catering enquiry flow with event type, guest count, 
                  and menu preferences for weddings, corporate events, and festivals.
                </p>

                <div className="mern__stack">
                  {STACK.map((tech) => (
                    <span key={tech} className="mern__stack-tag">{tech}</span>
                  ))}
                </div>

                <div className="mern__links">
                  <a
                    href="https://supreme-chappathi.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mern__link"
                  >
                    Live site
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </a>
                  <a
                    href="https://github.com/Gurudayal-Udayakumar/supreme-chappathi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mern__link"
                  >
                    GitHub
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M7 17L17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </a>
                </div>
              </div>

              <div className="mern__visual">
                <img
                  src="/supreme-chappathi.png"
                  alt="Supreme Chappathi Store"
                  className="mern__screenshot"
                />
                <span className="mern__visual-annotation">
                  pre-launch — being populated with real catalog
                </span>
              </div>
            </div>

            {/* Sticky note — separate element */}
            <div className="mern__sticky">
              <span className="mern__sticky-text">finally.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
