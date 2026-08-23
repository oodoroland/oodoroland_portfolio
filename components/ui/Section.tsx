import type { ReactNode } from "react";
import { Container } from "./Container";
import styles from "./Section.module.css";

interface SectionProps {
  id: string;
  number: string;
  title: string;
  lede?: string;
  children: ReactNode;
}

export function Section({ id, number, title, lede, children }: SectionProps) {
  return (
    <section className={styles.section} id={id}>
      <Container>
        <div className={styles.head}>
          <span className={`${styles.num} mono`}>{number}</span>
          <div>
            <h2>{title}</h2>
            {lede && <p className={styles.lede}>{lede}</p>}
          </div>
        </div>
        <div className={styles.body}>
          <div className={styles.content}>{children}</div>
        </div>
      </Container>
    </section>
  );
}
