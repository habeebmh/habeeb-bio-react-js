import Entry, { Role } from './Entry';
import page from '../pages/Biography.module.css';
import styles from './Ventures.module.css';

const shots = [
  { src: '/assets/logic-mosaic-preview.jpg', href: 'https://logicmosaic.app', alt: 'Logic Mosaic website showing its geometric puzzle game and characters' },
  { src: '/assets/refreport-preview.jpg', href: 'https://refreport.net', alt: 'RefReport website showing digital match reporting for sports officials' },
];

const Ventures = () => (
  <section className={`${page.section} ${page.ventures}`} id="ventures" aria-labelledby="ventures-heading">
    <h2 className={page.heading} id="ventures-heading">Built on the side</h2>
    <div className={styles.entries}>
      <Entry name="Hooshmand Enterprises" dates="May 2022 — Present" logo={{ src: '/assets/HooshmandEnterprisesLogo.webp', alt: 'hooshmand enterprises logo', href: 'https://hooshmandenterprises.com' }}>
        <Role title="Founder" dates="May 2022 to Present">
          <p>Projects & Partnerships:</p>
          <ul>
            <li><a href="https://logicmosaic.app" target="_blank" rel="noopener noreferrer">Logic Mosaic</a> — A geometric block puzzle game with solo play, daily challenges, and multiplayer.</li>
            <li><a href="https://refreport.net" target="_blank" rel="noopener noreferrer">RefReport</a> — Digital reporting for sports officials.</li>
            <li><a href="https://www.dfoa.com/" target="_blank" rel="noopener noreferrer">DFOA</a> — Football official draft software.</li>
            <li><a href="https://apps.apple.com/us/app/refclock-timer/id6476637373" target="_blank" rel="noopener noreferrer">RefClock Timer</a> — Timer app for soccer referees.</li>
          </ul>
        </Role>
        <div className={styles.shots}>
          {shots.map(({ src, href, alt }) => (
            <figure className={styles.shot} key={src}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                <img src={src} alt={alt} width="1200" height="900" loading="lazy" />
              </a>
            </figure>
          ))}
        </div>
      </Entry>
      <Entry name="Famous in Dallas" dates="June 2026 — Present" logo={{ src: '/assets/FamousInDallasLogo.webp', alt: 'Famous in Dallas logo', light: true }}>
        <Role title="Investor" dates="June 2026 to Present">
          <p>Investor in an independent fashion brand based in Dallas, Texas.</p>
          <a className={styles.collection} href="https://famousindallas.com" target="_blank" rel="noopener noreferrer">View the collection</a>
        </Role>
      </Entry>
    </div>
  </section>
);

export default Ventures;
