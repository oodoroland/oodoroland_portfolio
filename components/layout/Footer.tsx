import { Container } from "@/components/ui/Container";
import styles from "./Footer.module.css";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <span>
          © <span suppressHydrationWarning>{year}</span> Roland Uchenna Oodo
        </span>
        <span>Built with Fraunces, Public Sans &amp; IBM Plex Mono</span>
        <a href="#top">Back to top ↑</a>
      </Container>
    </footer>
  );
}
