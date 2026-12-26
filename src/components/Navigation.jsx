import styles from './Navigation.module.css';

const Navigation = () => (
  <nav className={`wrap ${styles.nav}`} aria-label="Main navigation">
    <a className={styles.brand} href="/#top" aria-label="Habeeb Hooshmand home">
      <img src="/assets/habeeb-sign-white.png" alt="" width="56" height="56" />
    </a>
    <div className={styles.items}>
      <a href="/#experience">Experience</a>
      <a href="/#research">Research</a>
      <a href="/#outside">Outside</a>
      <a href="/#contact">Contact</a>
    </div>
  </nav>
);

export default Navigation;
