import useInView from '../hooks/useInView';
import page from '../pages/Biography.module.css';
import styles from './Outside.module.css';

const external = { target: '_blank', rel: 'noopener noreferrer' };

const Outside = () => {
  const room = useInView();

  return (
    <section className={page.section} id="outside" aria-labelledby="outside-heading">
      <h2 className={page.heading} id="outside-heading">Outside engineering</h2>
      <div className={styles.row}>
        <div className={styles.words}>
          <p className={styles.opening}>A little bit of everything.</p>
          <div className={styles.pursuit}>
            <p>House DJ & producer.</p>
            <div className={styles.links}>
              <a href="https://nightmethodagency.com/habeeb" {...external}>Behind the decks</a>
              <a href="https://nightmethodagency.com/habeeb" {...external}>Discover my music</a>
            </div>
          </div>
          <div className={styles.pursuit}>
            <p>Soccer referee in the NCAA, MASL & lower division pro leagues.</p>
            <div className={styles.links}>
              <a href="https://apps.apple.com/us/app/refclock-timer/id6476637373" {...external}>RefClock Timer</a>
            </div>
          </div>
        </div>
        <img
          className={styles.decks}
          src="/assets/outside-decks-540.webp"
          srcSet="/assets/outside-decks-540.webp 540w, /assets/outside-decks-1066.webp 1066w"
          sizes="(min-width: 1024px) 360px, 100vw"
          alt="Habeeb smiling at the decks during a set"
          width="1066"
          height="1600"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className={styles.room} ref={room}>
        <img
          src="/assets/outside-room-1280.webp"
          srcSet="/assets/outside-room-800.webp 800w, /assets/outside-room-1280.webp 1280w, /assets/outside-room-1920.webp 1920w, /assets/outside-room-2560.webp 2560w"
          sizes="(min-width: 1296px) 1240px, 100vw"
          alt="A full venue seen from the balcony, with the Habeeb signature on the stage screen"
          width="2560"
          height="1440"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
};

export default Outside;
