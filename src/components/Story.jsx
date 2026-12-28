import page from '../pages/Biography.module.css';
import styles from './Story.module.css';

export const story = [
  { year: '2017', text: 'I joined InfoLab at Texas A&M and studied how people misbehave on social media.' },
  { year: '2018', text: 'I co-wrote a paper on H-1B visa applications.' },
  { year: '2019', text: 'I graduated from Texas A&M and started at Capital One.' },
  { year: '2020', text: 'My name went on two US patents.' },
  { year: '2021', text: 'Then a third.' },
  { year: '2022', text: 'I joined Self in February and founded Hooshmand Enterprises in May.' },
  { year: '2024', text: 'I released RefClock, a watch timer for soccer referees. A month later I became a Staff Software Engineer.' },
  { year: '2026', text: 'I played Breakaway Dallas and invested in Famous in Dallas.' },
];

const Story = () => (
  <section className={`${page.section} ${styles.story}`} id="story" aria-labelledby="story-heading">
    <h2 className={page.heading} id="story-heading">I do a lot of different things.</h2>
    <ol className={styles.rows} role="list">
      {story.map(({ year, text }) => (
        <li className={styles.row} key={year}>
          <time className={styles.year} dateTime={year}>{year}</time>
          <p className={styles.text}>{text}</p>
        </li>
      ))}
    </ol>
  </section>
);

export default Story;
