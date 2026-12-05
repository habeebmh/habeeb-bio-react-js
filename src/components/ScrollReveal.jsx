import { Children, cloneElement, isValidElement } from 'react';
import styles from './ScrollReveal.module.css';

const countWords = children => Children.toArray(children).reduce((total, child) => {
  if (typeof child === 'string') return total + (child.match(/\S+/g)?.length ?? 0);
  return total + (isValidElement(child) ? countWords(child.props.children) : 0);
}, 0);

const ScrollReveal = ({ children }) => {
  const total = countWords(children);
  let index = 0;
  const reveal = nodes => Children.map(nodes, child => {
    if (typeof child === 'string') {
      return child.split(/(\s+)/).map((part, key) => {
        if (!part.trim()) return part;
        const progress = index++ / total;
        return <span key={key} className={styles.word} style={{ '--start': `${5 + progress * 25}%`, '--end': `${15 + progress * 25}%` }}>{part}</span>;
      });
    }
    return isValidElement(child) ? cloneElement(child, {}, reveal(child.props.children)) : child;
  });
  return <span className={styles.reveal}>{reveal(children)}</span>;
};
export default ScrollReveal;
