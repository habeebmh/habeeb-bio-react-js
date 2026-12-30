import { jobs } from '../facts';
import Entry, { Role } from './Entry';
import Line from './Line';
import page from '../pages/Biography.module.css';
import styles from './EarlierRoles.module.css';

const { capitalOne, infoLab } = jobs;

const roles = job => job.roles.map(({ title, dates, lines }) => (
  <Role key={title} title={title} dates={dates}>
    <ul>
      {lines.map((line, index) => <li key={index}><Line>{line}</Line></li>)}
    </ul>
  </Role>
));

const EarlierRoles = () => (
  <section className={page.section} id="earlier" aria-labelledby="earlier-heading">
    <h2 className={page.heading} id="earlier-heading">Before that</h2>
    <div className={styles.entries}>
      <Entry name={capitalOne.name} dates={capitalOne.dates} logo={{ src: '/assets/CapitalOneLogo.webp', alt: 'capital one logo', href: 'https://capitalone.com', light: true }}>
        <p className={styles.titles}>Associate Software Engineer, then Software Engineer</p>
        <details>
          <summary className={styles.summary}>What I did at Capital One</summary>
          {roles(capitalOne)}
        </details>
      </Entry>
      <Entry name={infoLab.name} dates={infoLab.dates} logo={{ text: 'A&M', light: true }}>
        <p className={styles.titles}>Research Assistant</p>
        <details>
          <summary className={styles.summary}>What I did at InfoLab</summary>
          {roles(infoLab)}
        </details>
      </Entry>
    </div>
  </section>
);

export default EarlierRoles;
