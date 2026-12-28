import styles from './Story.module.css';

const numerals = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

const StoryYear = ({ year }) => (
  <div className={styles.giant} data-year="" aria-hidden="true">
    {[...year].map((digit, place) => (
      <span className={styles.window} key={place}>
        <span className={styles.strip} style={{ '--d': digit }}>
          {numerals.map((numeral) => <span className={styles.numeral} key={numeral}>{numeral}</span>)}
        </span>
      </span>
    ))}
  </div>
);

export default StoryYear;
