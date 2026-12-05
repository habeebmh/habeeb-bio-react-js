import ScrollReveal from './ScrollReveal';
import styles from './About.module.css';

const About = () => (
  <section id="about" className={styles.about} aria-labelledby="intro-heading">
    <div className={`wrap hero ${styles.hero}`} data-enter>
      <div className={styles.intro}>
        <h1 id="intro-heading">Habeeb<br />Hooshmand.</h1>
        <p className={styles.roles}><ScrollReveal>Staff Software Engineer · Dallas, Texas.</ScrollReveal></p>
        <p className={styles.description}><ScrollReveal>I lead engineering work at <a href="#experience">Self</a> and build software through <a href="https://hooshmandenterprises.com">Hooshmand Enterprises</a>.</ScrollReveal></p>
        <p className={styles.education}>Texas A&M University <span> / </span> Class of 2019</p>
        <div className={styles.actions}>
          <a className="button" href="mailto:habeeb@hooshmandenterprsies.com">Get in touch</a>
        </div>
        <nav className={styles.profiles} aria-label="Professional profiles">
          <a href="https://www.linkedin.com/in/habeebhooshmand/">LinkedIn</a>
          <a href="https://github.com/habeebmh">GitHub</a>
          <a href="https://scholar.google.com/citations?user=iP66x48AAAAJ&hl=en">Google Scholar</a>
        </nav>
        <p className={styles.interests}><ScrollReveal>Outside engineering, I’m a <a href="https://nightmethodagency.com/habeeb">DJ & producer</a> and <a href="https://apps.apple.com/us/app/refclock-timer/id6476637373">soccer referee</a>.</ScrollReveal></p>
      </div>
      <figure className={styles.portrait}><img src="/assets/HabeebPortrait.webp" alt="Habeeb Hooshmand in a professional studio portrait" width="1000" height="1500" fetchPriority="high" /></figure>
    </div>
  </section>
);
export default About;
