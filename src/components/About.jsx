import styles from './About.module.css';

const external = { target: '_blank', rel: 'noopener noreferrer' };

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
      <figcaption>Habeeb Hooshmand · Dallas, Texas</figcaption>
    </figure>
    <div className={styles.signature}>
      <img src="/assets/habeeb-sign-white.png" alt="" aria-hidden="true" width="1500" height="1500" />
    </div>
    <div className={styles.intro}>
      <h1 id="intro-heading">Habeeb Hooshmand.</h1>
      <p className={styles.role}>Staff Software Engineer at Self · Dallas, Texas</p>
      <p className={styles.sentence}>I build software, bring people together through music, and stay close to the game. Different worlds. The same curiosity.</p>
      <p className={styles.education}>Texas A&M University / Class of 2019</p>
      <a className="button" href="mailto:habeeb@hooshmandenterprises.com">Get in touch</a>
      <div className={styles.profiles}>
        <a href="https://www.linkedin.com/in/habeebhooshmand/" {...external}>LinkedIn</a>
        <a href="https://github.com/habeebmh" {...external}>GitHub</a>
        <a href="https://www.instagram.com/iamhabeebh/" {...external}>Instagram</a>
        <a href="https://scholar.google.com/citations?user=iP66x48AAAAJ&hl=en" {...external}>Scholar</a>
      </div>
      <ul className={styles.facets}>
        <li>
          <a className={styles.facet} href="#experience">Engineering</a>
          <span>Staff Software Engineer at <a href="https://www.self.inc" {...external}>Self</a></span>
        </li>
        <li>
          <a className={styles.facet} href="https://hooshmandenterprises.com" {...external}>Entrepreneurship</a>
          <span>Founder of <a href="https://hooshmandenterprises.com" {...external}>Hooshmand Enterprises</a></span>
        </li>
        <li>
          <a className={styles.facet} href="https://nightmethodagency.com/habeeb" {...external}>Music</a>
          <span>House DJ & producer. <a href="https://nightmethodagency.com/habeeb" {...external}>Behind the decks</a></span>
        </li>
        <li>
          <a className={styles.facet} href="https://apps.apple.com/us/app/refclock-timer/id6476637373" {...external}>On the pitch</a>
          <span>Soccer referee in the NCAA, MASL & lower division pro leagues.</span>
        </li>
      </ul>
    </div>
  </section>
);
export default About;
