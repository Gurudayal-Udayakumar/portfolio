import { useScrollReveal } from '../hooks/useScrollReveal';
import './Skills.css';

const SKILL_GROUPS = [
  {
    label: 'Shopify',
    skills: [
      'Liquid',
      'Dawn Theme',
      'Section Schema',
      'Metafields',
      'visible_if Conditions',
      'Storefront API',
      'Theme Customization',
    ],
  },
  {
    label: 'Frontend',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript (AJAX, ES6+)',
      'jQuery',
      'Bootstrap',
      'React',
    ],
  },
  {
    label: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'MongoDB'],
  },
  {
    label: 'Tools',
    skills: ['Git', 'Figma', 'VS Code', 'Shopify CLI'],
  },
];

export default function Skills() {
  const sectionRef = useScrollReveal();

  return (
    <section className="skills section-spacing" id="skills" ref={sectionRef}>
      <div className="container">
        <h2 className="skills__heading reveal">Skills</h2>
        <div className="skills__groups reveal-stagger">
          {SKILL_GROUPS.map(({ label, skills }) => (
            <div key={label} className="skills__group reveal">
              <span className="skills__group-label">{label}</span>
              <div className="skills__chips">
                {skills.map((skill) => (
                  <span key={skill} className="skills__chip">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
