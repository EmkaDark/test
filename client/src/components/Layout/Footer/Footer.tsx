import Container from "../../Container/Container";
import styles from "./Footer.module.scss";
const Footer = () => {
  return (
    <footer className={styles.footer}>
      <Container>
        <a href="/" className={styles.logo}>
          By Emka Dark
        </a>
      </Container>
    </footer>
  );
};

export default Footer;
