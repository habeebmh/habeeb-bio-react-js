import ScrollReveal from './ScrollReveal';
import styles from './CareerTimeline.module.css';

const Position = ({ date, title, description }) => (<div className={styles.positionContainer}><p className={styles.positionTitle}>{title}</p><p className={styles.date}>{date}</p><div>{description}</div></div>);

const CareerTimeline = () => (<ol className={styles.container} role="list" aria-label="Career timeline"><li className={styles.entry}><div className={`${styles.organization} ${styles.logoDark}`}><a href="https://self.inc" target="_blank" rel="noopener noreferrer"><img width="32" height="32" loading="lazy" src={'/assets/SelfLogo.webp'} alt="self inc logo" /></a></div><div><h3>Self</h3><p>Feb 2022 &mdash; Present</p>
            <Position title={'Staff Software Engineer'} date={'Mar 2024 to Present'} description={(
              <ul>
                <li><ScrollReveal>Staff Engineer leading the Customer Experience team.</ScrollReveal></li>
                <li><ScrollReveal>Owner of the Self App and Web experiences.</ScrollReveal></li>
                <li><ScrollReveal>Company AI Champion.</ScrollReveal></li>
                <li><ScrollReveal>Responsible for cross-sell and up-sell initiatives and integrations with third-party vendors.</ScrollReveal></li>
                <li><ScrollReveal>Stack: React.js and React Native (front end); Python and Node.js (back end); Bitrise (builds); AWS; LaunchDarkly (experimentation); Contentful (CMS).</ScrollReveal></li>
              </ul>
            )} />

            <Position title={'Senior Software Engineer'} date={'Feb 2022 to Mar 2024'} description={(
              <ul>
                <li><ScrollReveal>Senior Front End Engineer on the Marketplace team.</ScrollReveal></li>
                <li><ScrollReveal>Leader of projects in the front end work-stream on the App and Website.</ScrollReveal></li>
                <li><ScrollReveal>Integrating with several third parties to bring offers to customers.</ScrollReveal></li>
              </ul>
            )}/>
          <figure className={styles.careerPhoto}><img src="/assets/habeeb-event.jpg" alt="Habeeb Hooshmand at an event in front of a Self backdrop" width="354" height="520" loading="lazy" /></figure></div></li>
<li className={styles.entry}><div className={styles.organization}><img width="32" height="32" loading="lazy" src='/assets/FamousInDallasLogo.webp' alt='Famous in Dallas logo' /></div><div><h3>Famous in Dallas</h3><p>June 2026 &mdash; Present</p>
            <Position title={'Investor'} date={'June 2026 to Present'} description={(
              <>
                <p><ScrollReveal>Investor in an independent fashion brand based in Dallas, Texas.</ScrollReveal></p>
                <a href='https://famousindallas.com' target='_blank' rel='noopener noreferrer'>View the collection</a>
              </>
            )} />
          </div></li>
<li className={styles.entry}><div className={`${styles.organization} ${styles.logoDark}`}><a href="https://hooshmandenterprises.com" target="_blank" rel="noopener noreferrer"><img width="32" height="32" loading="lazy" src='/assets/HooshmandEnterprisesLogo.webp' alt="hooshmand enterprises logo" /></a></div><div><h3>Hooshmand Enterprises</h3><p>May 2022 &mdash; Present</p>
            <Position
              date={'May 2022 to Present'}
              title={'Founder'}
              description={(
                <>
                  <p>Projects & Partnerships:</p>
                  <ul>
                    <li><ScrollReveal><a href='https://logicmosaic.app' target='_blank' rel='noopener noreferrer'>Logic Mosaic</a> &mdash; A geometric block puzzle game with solo play, daily challenges, and multiplayer.</ScrollReveal></li>
                    <li><ScrollReveal><a href='https://refereport.net' target='_blank' rel='noopener noreferrer'>RefReport</a> &mdash; Digital reporting for sports officials.</ScrollReveal></li>
                    <li><ScrollReveal><a href='https://www.dfoa.com/' target='_blank' rel='noopener noreferrer'>DFOA</a> &mdash; Football official draft software.</ScrollReveal></li>
                    <li><ScrollReveal><a href="https://apps.apple.com/us/app/refclock-timer/id6476637373" target='_blank' rel='noopener noreferrer'>RefClock Timer</a> &mdash; Timer app for soccer referees.</ScrollReveal></li>
                  </ul>
                </>
              )}
            />
          <div className={styles.projectPreviews}>
              <figure><a href="https://logicmosaic.app" target="_blank" rel="noopener noreferrer"><img src="/assets/logic-mosaic-preview.jpg" alt="Logic Mosaic website showing its geometric puzzle game and characters" width="1200" height="900" loading="lazy" /></a></figure>
              <figure><a href="https://refreport.net" target="_blank" rel="noopener noreferrer"><img src="/assets/refreport-preview.jpg" alt="RefReport website showing digital match reporting for sports officials" width="1200" height="900" loading="lazy" /></a></figure>
            </div></div></li>
<li className={styles.entry}><div className={styles.organization}><a href="https://capitalone.com" target="_blank" rel="noopener noreferrer"><img width="32" height="32" loading="lazy" src={'/assets/CapitalOneLogo.webp'} alt="capital one logo" /></a></div><div><h3>Capital One</h3><p>Aug 2019 &mdash; Feb 2022</p>
            <Position title={'Software Engineer'} date={'Jul 2020 to Feb 2022'} description={(
              <ul>
                <li><ScrollReveal>Front end lead working in Shared Tech.</ScrollReveal></li>
                <li><ScrollReveal>Subject matter expert on Web Components (using <a target='_blank' rel='noopener noreferrer' href='https://lit.dev'>Lit</a>).</ScrollReveal></li>
                <li><ScrollReveal>Building AI driven solution for compliance advisors to easily consume trending FTC/FDIC data.</ScrollReveal></li>
              </ul>
            )} />

            <Position title={'Associate Software Engineer'} date={'Aug 2019 to Jul 2020'} description={(
              <ul>
                <li><ScrollReveal>Working on post-origination flow for <a target='_blank' rel='noopener noreferrer' href='https://autorefi.capitalone.com/'>Auto Refinance</a>.</ScrollReveal></li>
              </ul>
            )} />
          </div></li>
<li className={styles.entry}><div className={styles.organization}><span className={styles.universityMark}>A&amp;M</span></div><div><h3>Texas A&M University (InfoLab)</h3><p>Jan 2017 &mdash; Jun 2019</p>
            <Position title={'Research Assistant'} date={'Jan 2017 to May 2019'} description={(
              <ul>
                <li><ScrollReveal>Research Assistant for <a target='_blank' rel='noopener noreferrer' href="https://infolab.tamu.edu/">InfoLab</a>.</ScrollReveal></li>
                <li><ScrollReveal>Advised by <a target='_blank' rel='noopener noreferrer' href='https://people.engr.tamu.edu/caverlee/index.html'>Dr. James Caverlee</a>.</ScrollReveal></li>
                <li><ScrollReveal>Researched user misbehavior on social media.</ScrollReveal></li>
              </ul>
            )}/>
          </div></li></ol>);
export default CareerTimeline;
