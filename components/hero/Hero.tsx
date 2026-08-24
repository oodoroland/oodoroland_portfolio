import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SystemWeave } from "./SystemWeave";
import styles from "./Hero.module.css";

const ARROW_ICON = (
  <svg viewBox="0 0 16 16" fill="none">
    <path
      d="M3 8h10M9 4l4 4-4 4"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <Container className={styles.grid}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>
            <span className={styles.dot} />
            <span className={styles.software_title}>Software Engineer</span> - Systems &amp; Infrastructure
          </p>
          <h1>Roland Oodo</h1>
          <p className={styles.sub}>
            I build production systems for startups and growing businesses - API, database,
            frontend, payments, and the infrastructure they run on.{" "}
            <em>Not just the code. The system.</em>
          </p>

          {/* <div className={styles.facts}>
            <div>
              <span className={styles.label}>LOCATION</span>
              <span>Nigeria · remote · open to relocation (Ireland)</span>
            </div>
            <div>
              <span className={styles.label}>FOCUS</span>
              <span>Backend architecture, production infrastructure, AI-assisted product features</span>
            </div>
            <div>
              <span className={styles.label}>CURRENTLY</span>
              <span>Co-Founder &amp; Technical Lead, Servyst</span>
            </div>
          </div> */}

          <div className={styles.cta}>
            <Button href="#work" icon={ARROW_ICON}>
              View selected work
            </Button>
            <Button href="/resume.pdf" variant="ghost" external>
              Download resume
            </Button>
          </div>
        </div>

        <SystemWeave />
      </Container>
      <p className={styles.scroll}>SCROLL</p>
    </section>
  );
}
