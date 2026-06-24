import { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './MernProject.css';

const PROJECTS = [
  {
    id: 'chappathi',
    title: 'Supreme Chappathi',
    shortSummary: 'Full-stack MERN store — real order flow, delivery branching, catering enquiries.',
    fullDescription: [
      'A full-stack MERN e-commerce store for a local food business — currently pre-launch, being populated with the real product catalog.',
      'Real order flow, not a cart demo — order numbers generate on save, delivery branches into bus route, direct delivery, or pickup, each with its own validation (bus orders need a route, direct orders need an address). Customers can track orders by order number. Built a separate catering enquiry flow with event type, guest count, and menu preferences for weddings, corporate events, and festivals.'
    ],
    stack: ['React (Vite)', 'Node/Express', 'MongoDB', 'Vercel', 'Render'],
    liveUrl: 'https://supreme-chappathi.vercel.app/',
    githubUrl: 'https://github.com/Gurudayal-Udayakumar/supreme-chappathi',
    image: '/supreme-chappathi.png',
    imageAnnotation: 'pre-launch — being populated with real catalog',
    rotationClass: 'mern__card--left',
    hasSticky: true,
    annotation: 'a real store, not a demo',
  },
  {
    id: 'learnhub',
    title: 'LearnHub — LMS',
    shortSummary: 'Full-stack learning platform — courses, task workflows, mentor appointments.',
    fullDescription: [
      'A full-stack MERN learning platform with three roles — student, mentor, admin — each with a different experience. Students enroll in courses and submit tasks, mentors review submissions and approve appointment bookings, admins manage the platform.',
      'Courses are structured into modules with video lessons. Task submissions are tracked through a pending → evaluated workflow with instructor feedback and scoring. A separate appointment system lets students book mentor sessions, with mentor approval and meeting links. Also includes a lightweight job board and an in-app messaging system between users.'
    ],
    stack: ['React (Vite)', 'Tailwind', 'Node/Express', 'MongoDB', 'Vercel', 'Render'],
    liveUrl: 'https://lms-system-1u71.vercel.app/',
    githubUrl: 'https://github.com/Hari-2812/Lms-System',
    rotationClass: 'mern__card--right',
    hasSticky: false,
    annotation: 'three distinct user roles',
  }
];

function MernCard({ project }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`mern__card ${project.rotationClass} reveal`}>
      <div className="mern__card-content">
        {project.annotation && <span className="mern__annotation">{project.annotation}</span>}
        <h3 className="mern__title">{project.title}</h3>
        
        <div className="mern__stack">
          {project.stack.map((tech) => (
            <span key={tech} className="mern__stack-tag">{tech}</span>
          ))}
        </div>

        {/* Collapsed state UI */}
        {!isExpanded && (
          <div className="mern__collapsed-view">
            <p className="mern__short-summary">{project.shortSummary}</p>
            <button 
              className="mern__expand-btn"
              onClick={() => setIsExpanded(true)}
              aria-expanded={isExpanded}
            >
              + Read more
            </button>
          </div>
        )}

        {/* Expanded state UI using CSS Grid 0fr transition trick */}
        <div className={`mern__collapsible ${isExpanded ? 'expanded' : ''}`}>
          <div className="mern__collapsible-inner">
            <div className="mern__full-desc">
              {project.fullDescription.map((p, i) => (
                <p key={i} className="mern__description">{p}</p>
              ))}
            </div>

            <div className="mern__links">
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="mern__link">
                Live site
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7" /><path d="M7 7h10v10" /></svg>
              </a>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="mern__link">
                GitHub
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7" /><path d="M7 7h10v10" /></svg>
              </a>
            </div>

            {project.image && (
              <div className="mern__visual">
                <img src={project.image} alt={project.title} className="mern__screenshot" />
                {project.imageAnnotation && (
                  <span className="mern__visual-annotation">{project.imageAnnotation}</span>
                )}
              </div>
            )}

            <button 
              className="mern__collapse-btn"
              onClick={() => setIsExpanded(false)}
            >
              — Show less
            </button>
          </div>
        </div>
      </div>

      {project.hasSticky && (
        <div className="mern__sticky">
          <span className="mern__sticky-text">finally.</span>
        </div>
      )}
    </div>
  );
}

export default function MernProject() {
  const sectionRef = useScrollReveal();

  return (
    <section className="mern section-spacing" id="mern" ref={sectionRef}>
      <div className="container">
        <p className="mern__label reveal">Independent projects</p>

        <div className="mern__grid reveal-stagger">
          {PROJECTS.map((project) => (
            <MernCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
