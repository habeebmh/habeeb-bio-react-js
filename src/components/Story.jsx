import useActiveRow from '../hooks/useActiveRow';
import StoryYear from './StoryYear';
import page from '../pages/Biography.module.css';
import styles from './Story.module.css';

export const story = [
  { year: '2019', text: 'I started at Capital One, working on what happens after someone refinances a car loan.' },
  { year: '2020', text: 'I moved up to Software Engineer and got my first two US patents.' },
  { year: '2021', text: 'I got a third patent, for working out how items on a web page relate to each other.' },
  { year: '2022', text: 'I joined Self as a Senior Software Engineer on the Marketplace team, and founded Hooshmand Enterprises.' },
  { year: '2023', text: 'I launched RefReport, my reporting app for sports officials.' },
  { year: '2024', text: 'I became a Staff Software Engineer, leading the Marketplace team, and released RefClock, my timer app for soccer referees.' },
  { year: '2025', text: 'I was a launch engineer on Self Cash, a cash advance in the Self app. More than 95,000 customers had joined the waitlist.' },
  { year: '2026', text: 'I became the front end lead at Self, running the Customer Experience team. I’m also the company AI Champion, and I’m building AI agents for security.' },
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
