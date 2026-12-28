import useInView from '../hooks/useInView';
import Entry from './Entry';
import page from '../pages/Biography.module.css';
import styles from './Ventures.module.css';

const products = [
  { name: 'RefReport', href: 'https://refreport.net', line: 'Digital reporting for sports officials. Used by the Major Arena Soccer League.' },
  { name: 'RefClock Timer', href: 'https://apps.apple.com/us/app/refclock-timer/id6476637373', line: 'Timer app for soccer referees.' },
  { name: 'DFOA', href: 'https://www.dfoa.com/', line: 'Draft software for football officials.' },
  { name: 'Logic Mosaic', href: 'https://logicmosaic.app', line: 'A geometric block puzzle game with solo play, daily challenges, and multiplayer.' },
];

const Ventures = () => {
  const list = useInView();

  return (
    <section className={page.section} id="ventures" aria-labelledby="ventures-heading">
      <h2 className={page.heading} id="ventures-heading">Things I’ve made</h2>
      <Entry name="Hooshmand Enterprises" dates="Founder, May 2022 — Present" logo={{ src: '/assets/HooshmandEnterprisesLogo.webp', alt: 'hooshmand enterprises logo', href: 'https://hooshmandenterprises.com' }}>
        <ul className={styles.products} ref={list} role="list">
          {products.map(({ name, href, line }, index) => (
            <li key={name} style={{ '--i': index }}>
              <h4 className={styles.name}><a href={href} target="_blank" rel="noopener noreferrer">{name}</a></h4>
              <p className={styles.line}>{line}</p>
            </li>
          ))}
        </ul>
      </Entry>
      <Entry name="Famous in Dallas" dates="Investor, June 2026 — Present" logo={{ src: '/assets/FamousInDallasLogo.webp', alt: 'Famous in Dallas logo', light: true }}>
        <p className={`${styles.line} ${styles.brand}`}>Investor in an independent fashion brand based in Dallas, Texas.</p>
        <a className={styles.collection} href="https://famousindallas.com" target="_blank" rel="noopener noreferrer">View the collection</a>
      </Entry>
    </section>
  );
};

export default Ventures;
