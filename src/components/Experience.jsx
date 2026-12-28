import Entry, { Role } from './Entry';
import page from '../pages/Biography.module.css';
import styles from './Experience.module.css';

const Experience = () => (
  <section className={page.section} id="experience" aria-labelledby="experience-heading">
    <h2 className={page.heading} id="experience-heading">Experience</h2>
    <Entry name="Self" dates="Feb 2022 — Present" logo={{ src: '/assets/SelfLogo.webp', alt: 'self inc logo', href: 'https://self.inc' }}>
      <div className={styles.roles}>
        <Role title="Staff Software Engineer" dates="Mar 2024 to Present">
          <ul>
            <li>Lead of the Customer Experience team, the front end team that owns the Self app and website.</li>
            <li>Building AI agents for security (2026).</li>
            <li>Company AI Champion (2026).</li>
            <li>Launch engineer on Self Cash (2025), a small cash advance in the Self app. More than 95,000 customers joined the waitlist before launch.</li>
            <li>Previously lead of the Marketplace team.</li>
            <li>Responsible for cross-sell and up-sell initiatives and integrations with third-party vendors.</li>
            <li>Stack: React.js and React Native (front end); Python and Node.js (back end); Bitrise (builds); AWS; LaunchDarkly (experimentation); Contentful (CMS).</li>
          </ul>
        </Role>
        <Role title="Senior Software Engineer" dates="Feb 2022 to Mar 2024">
          <ul>
            <li>Senior Front End Engineer on the Marketplace team.</li>
            <li>The Marketplace matches Self customers with loans and other offers from outside financial companies.</li>
            <li>Leader of projects in the front end work-stream on the App and Website.</li>
            <li>Integrating with several third parties to bring offers to customers.</li>
            <li>Brought RentTrack and LevelCredit, which Self acquired, into the Marketplace.</li>
          </ul>
        </Role>
      </div>
    </Entry>
  </section>
);

export default Experience;
