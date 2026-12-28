import Entry, { Role } from './Entry';
import page from '../pages/Biography.module.css';
import styles from './EarlierRoles.module.css';

const EarlierRoles = () => (
  <section className={page.section} id="earlier" aria-labelledby="earlier-heading">
    <h2 className={page.heading} id="earlier-heading">Before that</h2>
    <div className={styles.entries}>
      <Entry name="Capital One" dates="Aug 2019 — Feb 2022" logo={{ src: '/assets/CapitalOneLogo.webp', alt: 'capital one logo', href: 'https://capitalone.com', light: true }}>
        <p className={styles.titles}>Associate Software Engineer, then Software Engineer</p>
        <details>
          <summary className={styles.summary}>What I did at Capital One</summary>
          <Role title="Software Engineer" dates="Jul 2020 to Feb 2022">
            <ul>
              <li>Front end engineer working in Shared Tech.</li>
              <li>Subject matter expert on Web Components (using <a href="https://lit.dev" target="_blank" rel="noopener noreferrer">Lit</a>).</li>
              <li>Building AI driven solution for compliance advisors to easily consume trending FTC/FDIC data.</li>
            </ul>
          </Role>
          <Role title="Associate Software Engineer" dates="Aug 2019 to Jul 2020">
            <ul>
              <li>Working on post-origination flow for <a href="https://autorefi.capitalone.com/" target="_blank" rel="noopener noreferrer">Auto Refinance</a>.</li>
            </ul>
          </Role>
        </details>
      </Entry>
      <Entry name="Texas A&M University (InfoLab)" dates="Jan 2017 — Jun 2019" logo={{ text: 'A&M', light: true }}>
        <p className={styles.titles}>Research Assistant</p>
        <details>
          <summary className={styles.summary}>What I did at InfoLab</summary>
          <Role title="Research Assistant" dates="Jan 2017 to May 2019">
            <ul>
              <li>Research Assistant for <a href="https://infolab.tamu.edu/" target="_blank" rel="noopener noreferrer">InfoLab</a>.</li>
              <li>Advised by <a href="https://people.engr.tamu.edu/caverlee/index.html" target="_blank" rel="noopener noreferrer">Dr. James Caverlee</a>.</li>
              <li>Researched user misbehavior on social media.</li>
            </ul>
          </Role>
        </details>
      </Entry>
    </div>
  </section>
);

export default EarlierRoles;
