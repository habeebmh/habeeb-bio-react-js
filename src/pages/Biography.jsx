import ScrollReveal from '../components/ScrollReveal';
import CareerTimeline from '../components/CareerTimeline';
import About from '../components/About';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import PapersPatents from '../components/PapersPatents';
import styles from './Biography.module.css';

const Biography = () => (
  <div className={styles.page} id="top">
    <a className="skipLink" href="#main">Skip to content</a>
    <header><Navigation /></header>
    <main id="main">
      <About />
      <section className={styles.section} id="experience" aria-labelledby="experience-heading">
        <div className="wrap">
          <div className={styles.sectionHeader}>
            <h2 id="experience-heading"><ScrollReveal>Experience</ScrollReveal></h2>
          </div>
          <CareerTimeline />
        </div>
      </section>
      <section className={`${styles.section} ${styles.research}`} id="research" aria-labelledby="research-heading">
        <div className="wrap">
          <div className={styles.sectionHeader}>
            <h2 id="research-heading"><ScrollReveal>Papers &amp; patents.</ScrollReveal></h2>
          </div>
          <PapersPatents />
        </div>
      </section>
      <section className={styles.connect} id="contact" aria-labelledby="connect-heading">
        <div className="wrap">
          <div><h2 id="connect-heading">Let’s connect.</h2></div>
          <a className="button" href="mailto:habeeb@hooshmandenterprsies.com">Get in touch <span aria-hidden="true">↗</span></a>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);
export default Biography;
