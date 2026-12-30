import { papers } from '../facts';
import useInView from '../hooks/useInView';
import styles from './PapersPatents.module.css';

const PapersPatents = () => {
  const list = useInView();

  return (
    <>
      <ol className={styles.list} ref={list} role="list">
        {papers.map((paper, index) => (
          <li className={styles.paper} key={paper.url} style={{ '--i': index }}>
            <span className={styles.year}>{paper.year}</span>
            <span className={styles.record}>{paper.record}</span>
            <div>
              <h3 className={styles.title}>
                <a href={paper.url} target="_blank" rel="noopener noreferrer">{paper.title}</a>
              </h3>
              <p className={styles.authors}>{paper.authors}</p>
              <details>
                <summary className={styles.summary} aria-label={`Read abstract: ${paper.title}`}>Read abstract</summary>
                <p className={styles.abstract}>{paper.description}</p>
              </details>
            </div>
          </li>
        ))}
      </ol>
      <a className={styles.scholar} href="https://scholar.google.com/citations?user=iP66x48AAAAJ" target="_blank" rel="noopener noreferrer">View all papers & patents on Google Scholar</a>
    </>
  );
};

export default PapersPatents;
