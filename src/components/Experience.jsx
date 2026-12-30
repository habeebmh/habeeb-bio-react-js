import { jobs, stack } from '../facts';
import Entry, { Role } from './Entry';
import Line from './Line';
import page from '../pages/Biography.module.css';
import styles from './Experience.module.css';

const Experience = () => (
  <section className={page.section} id="experience" aria-labelledby="experience-heading">
    <h2 className={page.heading} id="experience-heading">Experience</h2>
    <Entry name={jobs.self.name} dates={jobs.self.dates} logo={{ src: '/assets/SelfLogo.webp', alt: 'self inc logo', href: 'https://self.inc' }}>
      <div className={styles.roles}>
        {jobs.self.roles.map(({ title, dates, lines }, index) => (
          <Role key={title} title={title} dates={dates}>
            <ul>
              {lines.map((line, position) => <li key={position}><Line>{line}</Line></li>)}
              {index === 0 && <li>Stack: {stack}</li>}
            </ul>
          </Role>
        ))}
      </div>
    </Entry>
  </section>
);

export default Experience;
