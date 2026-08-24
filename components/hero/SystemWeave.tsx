import { WEAVE_STRANDS, WEAVE_VIEW_BOX } from "./system-weave-data";
import styles from "./SystemWeave.module.css";

const STRAND_CLASSES = [styles.strand1, styles.strand2, styles.strand3, styles.strand4, styles.strand5];

export function SystemWeave() {
  return (
    <div>
      <svg className={styles.svg} viewBox={WEAVE_VIEW_BOX} xmlns="http://www.w3.org/2000/svg">
        {WEAVE_STRANDS.map((strand, index) => (
          <path key={strand.id} d={strand.d} className={`${styles.strand} ${STRAND_CLASSES[index]}`} />
        ))}
      </svg>
      <p className={styles.caption}>FIG. 01 — MANY DISCIPLINES, ONE SYSTEM</p>
    </div>
  );
}
