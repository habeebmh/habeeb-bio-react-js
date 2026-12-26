import Entry, { Role } from './Entry';
import useInView from '../hooks/useInView';
import page from '../pages/Biography.module.css';
import styles from './Experience.module.css';

const Experience = () => {
  const photo = useInView();

  return (
    <section className={`${page.section} ${page.lead}`} id="experience" aria-labelledby="experience-heading">
      <h2 className={page.heading} id="experience-heading">Experience</h2>
      <Entry name="Self" dates="Feb 2022 — Present" logo={{ src: '/assets/SelfLogo.webp', alt: 'self inc logo', href: 'https://self.inc' }}>
        <div className={styles.frame}>
          <div className={styles.layout}>
            <div>
              <Role title="Staff Software Engineer" dates="Mar 2024 to Present">
                <ul>
                  <li>Staff Engineer leading the Customer Experience team.</li>
                  <li>Owner of the Self App and Web experiences.</li>
                  <li>Company AI Champion.</li>
                  <li>Responsible for cross-sell and up-sell initiatives and integrations with third-party vendors.</li>
                  <li>Stack: React.js and React Native (front end); Python and Node.js (back end); Bitrise (builds); AWS; LaunchDarkly (experimentation); Contentful (CMS).</li>
                </ul>
              </Role>
              <Role title="Senior Software Engineer" dates="Feb 2022 to Mar 2024">
                <ul>
                  <li>Senior Front End Engineer on the Marketplace team.</li>
                  <li>Leader of projects in the front end work-stream on the App and Website.</li>
                  <li>Integrating with several third parties to bring offers to customers.</li>
                </ul>
              </Role>
            </div>
            <figure className={styles.photo} ref={photo}>
              <img src="/assets/HabeebImage-880.webp" alt="Habeeb Hooshmand at an event in front of a Self backdrop" width="880" height="1292" loading="lazy" />
            </figure>
          </div>
        </div>
      </Entry>
    </section>
  );
};

export default Experience;
