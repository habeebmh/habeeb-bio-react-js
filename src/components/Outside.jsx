import page from '../pages/Biography.module.css';
import styles from './Outside.module.css';

const external = { target: '_blank', rel: 'noopener noreferrer' };

const Outside = () => (
  <section className={page.section} id="outside" aria-labelledby="outside-heading">
    <h2 className={page.heading} id="outside-heading">Outside engineering</h2>
    <div className={styles.band}>
      <p className={styles.opening}>A little bit of everything.</p>
      <ul className={styles.pursuits} role="list">
        <li className={styles.pursuit}>
          <p>House DJ & producer.</p>
          <div className={styles.links}>
            <a href="https://nightmethodagency.com/habeeb" {...external}>Behind the decks</a>
            <a href="https://nightmethodagency.com/habeeb" {...external}>Discover my music</a>
          </div>
        </li>
        <li className={styles.pursuit}>
          <p>Soccer referee in the NCAA, MASL & lower division pro leagues.</p>
          <div className={styles.links}>
            <a href="https://apps.apple.com/us/app/refclock-timer/id6476637373" {...external}>RefClock Timer</a>
          </div>
        </li>
      </ul>
    </div>
  </section>
);

export default Outside;
