import useActiveRow from '../hooks/useActiveRow';
import StoryYear from './StoryYear';
import page from '../pages/Biography.module.css';
import styles from './Story.module.css';

export const story = [
  { year: '2019', text: 'I started at Capital One, working on what happens after someone refinances a car loan.' },
  { year: '2020', text: 'I moved up to front end lead and got my first two US patents.' },
  { year: '2021', text: 'I got a third patent, for working out how items on a web page relate to each other.' },
  { year: '2022', text: 'I joined Self as a Senior Software Engineer and founded Hooshmand Enterprises.' },
  { year: '2024', text: 'I became a Staff Software Engineer and released RefClock, my timer app for soccer referees.' },
  { year: '2026', text: 'I lead the Customer Experience team at Self, and the Major Arena Soccer League uses RefReport, which I built.' },
];

const Story = () => {
  const [rows, active] = useActiveRow();

  return (
    <section className={`${page.section} ${styles.story}`} id="story" aria-labelledby="story-heading">
      <div className={styles.aside}>
        <h2 className={page.heading} id="story-heading">I do a lot of different things.</h2>
        <StoryYear year={story[active ?? 0].year} />
      </div>
      <ol className={styles.rows} role="list" ref={rows}>
        {story.map(({ year, text }, index) => (
          <li className={styles.row} key={year} data-active={active === null ? undefined : index === active}>
            <time className={styles.year} dateTime={year}>{year}</time>
            <p className={styles.text}>{text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Story;
