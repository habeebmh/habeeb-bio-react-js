import styles from './Footer.module.css';
const Footer = () => (
  <footer className={styles.footer}>
    <span>© {new Date().getFullYear()} Habeeb Hooshmand</span>
    <a href="https://www.instagram.com/iamhabeebh/">Instagram</a>
    <a href="#top">Back to top ↑</a>
  </footer>
);
export default Footer;
