import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { EDUCATION_ENTRIES } from "@/lib/data/education";
import styles from "./Education.module.css";

export function Education() {
  return (
    <Section id="education" number="§05" title="Education">
      {EDUCATION_ENTRIES.map((entry) => (
        <Reveal key={entry.degree} className={styles.row}>
          <span className={`${styles.period} mono`}>{entry.period}</span>
          <div>
            <h3>{entry.degree}</h3>
            <p>{entry.institution}</p>
          </div>
        </Reveal>
      ))}
    </Section>
  );
}
