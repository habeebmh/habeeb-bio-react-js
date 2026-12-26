import Experience from '../components/Experience';
import EarlierRoles from '../components/EarlierRoles';
import Ventures from '../components/Ventures';
import Outside from '../components/Outside';
import About from '../components/About';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import PapersPatents from '../components/PapersPatents';
import styles from './Biography.module.css';

const Biography = () => (
  <div id="top">
    <a className="skipLink" href="#main">Skip to content</a>
    <header><Navigation /></header>
    <main id="main">
      <div className="wrap"><About /></div>
      <div className={`wrap ${styles.columns}`}>
        <Experience />
        <section className={`${styles.section} ${styles.side}`} id="research" aria-labelledby="research-heading">
          <h2 className={styles.heading} id="research-heading">Papers & patents</h2>
          <PapersPatents />
        </section>
        <EarlierRoles />
        <Ventures />
      </div>
      <div className="wrap"><Outside /></div>
      <section className={styles.contact} id="contact" aria-labelledby="contact-heading">
        <div className="wrap">
          <h2 className={styles.heading} id="contact-heading">Let’s talk.</h2>
          <a className="button" href="mailto:habeeb@hooshmandenterprises.com">Say hello</a>
          <div className={styles.profiles}>
            <a href="https://www.linkedin.com/in/habeebhooshmand/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://github.com/habeebmh" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.instagram.com/iamhabeebh/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://scholar.google.com/citations?user=iP66x48AAAAJ&hl=en" target="_blank" rel="noopener noreferrer">Scholar</a>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);
export default Biography;
