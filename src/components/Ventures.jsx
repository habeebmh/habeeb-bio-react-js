import { company, products } from '../facts';
import useInView from '../hooks/useInView';
import Entry from './Entry';
import page from '../pages/Biography.module.css';
import styles from './Ventures.module.css';

const Ventures = () => {
  const list = useInView();

  return (
    <section className={page.section} id="ventures" aria-labelledby="ventures-heading">
      <h2 className={page.heading} id="ventures-heading">Things I’ve made</h2>
      <Entry name={company.name} dates={company.dates} logo={{ src: '/assets/HooshmandEnterprisesLogo.webp', alt: 'hooshmand enterprises logo', href: 'https://hooshmandenterprises.com' }}>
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
