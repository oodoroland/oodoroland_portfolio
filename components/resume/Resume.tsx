import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import styles from "./Resume.module.css";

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

export function Resume() {
  return (
    <Section id="resume" number="06" title="Resume">
      <Reveal className={styles.panel}>
        <div className={styles.left}>
          <h3>Full resume, one file.</h3>
          <p>
            Experience, technical skills, key projects, and education - the same source of truth
            this site is built from.
          </p>
          {/* <p className={styles.meta}>FORMAT: PDF &nbsp;·&nbsp; 2 PAGES</p> */}
        </div>
        <div className={styles.actions}>
          <Button href="/resume.pdf" external icon={ARROW_ICON}>
            View resume
          </Button>
          <Button href="/resume.pdf" variant="ghost" download>
            Download PDF
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
