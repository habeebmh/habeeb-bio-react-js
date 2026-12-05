import styles from './Navigation.module.css';
import ThemeToggle from './ThemeToggle';

const Navigation = () => (
  <nav className={styles.nav} aria-label="Main navigation">
    <a className={styles.brand} href="/#top" aria-label="Habeeb Hooshmand home">hh<span>.</span></a>
    <div className={styles.items}>
      <a href="/#experience">Experience</a>
      <a href="/#research">Research</a>
      <ThemeToggle />
    </div>
  </nav>
);

export default Navigation;
