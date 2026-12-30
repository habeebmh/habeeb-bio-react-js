import { jobs, person, resumeFile } from '../facts';
import styles from './About.module.css';

const About = () => (
  <section id="about" className={styles.about} aria-labelledby="intro-heading">
    <figure className={styles.portrait}>
      <img
        src="/assets/portrait-1200.webp"
        srcSet="/assets/portrait-800.webp 800w, /assets/portrait-1200.webp 1200w, /assets/portrait-1600.webp 1600w, /assets/portrait-2400.webp 2400w"
        sizes="(min-width: 1024px) 46vw, 100vw"
        alt="Habeeb Hooshmand in a professional studio portrait"
        width="1600"
        height="2400"
        fetchPriority="high"
      />
    </figure>
    <div className={styles.intro}>
      <h1 id="intro-heading">Habeeb Hooshmand.</h1>
      <p className={styles.role}>{person.title} at {jobs.self.name} · {person.city}</p>
      <p className={styles.sentence}>I build software, bring people together through music, and stay close to the game. Different worlds. The same curiosity.</p>
      <div className={styles.actions}>
        <a className="button" href={`mailto:${person.email}`}>Get in touch</a>
        <a className={styles.resume} href={`/${resumeFile}`} download>Download resume</a>
      </div>
    </div>
  </section>
);
export default About;
