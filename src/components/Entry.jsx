import styles from './Entry.module.css';

const Logo = ({ src, alt, href, text, light }) => {
  const tile = `${styles.logo} ${light ? styles.light : ''}`;
  if (text) return <span className={tile} aria-hidden="true">{text}</span>;
  const image = <img src={src} alt={alt} />;
  return href
    ? <a className={tile} href={href} target="_blank" rel="noopener noreferrer">{image}</a>
    : <span className={tile}>{image}</span>;
};

export const Role = ({ title, dates, children }) => (
  <section className={styles.role}>
    <h4 className={styles.roleTitle}>{title}</h4>
    <p className={styles.dates}>{dates}</p>
    {children}
  </section>
);

const Entry = ({ name, dates, logo, children }) => (
  <article className={styles.entry}>
    <header className={styles.header}>
      {logo && <Logo {...logo} />}
      <div>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.dates}>{dates}</p>
      </div>
    </header>
    {children}
  </article>
);

export default Entry;
