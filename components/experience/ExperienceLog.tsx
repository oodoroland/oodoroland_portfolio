"use client";

import { useState } from "react";
import { Counter } from "@/components/ui/Counter";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { EXPERIENCE_ENTRIES } from "@/lib/data/experience";
import { cn } from "@/lib/cn";
import { InlineText } from "@/lib/inline-text";
import styles from "./ExperienceLog.module.css";

export function ExperienceLog() {
  const [activeKey, setActiveKey] = useState(EXPERIENCE_ENTRIES[1].key);
  const { ref, isVisible } = useInViewOnce<HTMLDivElement>();

  function selectEntry(key: string, row: HTMLElement) {
    setActiveKey(key);
    if (window.innerWidth <= 900) {
      row.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  return (
    <div ref={ref} className={cn("reveal", isVisible && "is-in", styles.shell)}>
      <div className={styles.list} role="tablist" aria-label="Experience entries">
        {EXPERIENCE_ENTRIES.map((entry) => (
          <button
            key={entry.key}
            type="button"
            role="tab"
            aria-selected={entry.key === activeKey}
            className={entry.key === activeKey ? `${styles.row} ${styles.rowActive}` : styles.row}
            onClick={(event) => selectEntry(entry.key, event.currentTarget)}
          >
            <span className={`${styles.hash} mono`}>{entry.hash}</span>
            <span className={styles.main}>
              <span className={styles.role}>
                {entry.role} <span className={styles.co}>— {entry.company}</span>
                {entry.current && <span className={styles.currentDot} title="Current" />}
              </span>
              <span className={styles.period}>{entry.period}</span>
            </span>
          </button>
        ))}
      </div>

      <div className={styles.detail}>
        {EXPERIENCE_ENTRIES.map((entry) => {
          const isActive = entry.key === activeKey;
          return (
            <div
              key={entry.key}
              className={isActive ? `${styles.pane} ${styles.paneActive}` : styles.pane}
            >
              <div className={styles.detailHead}>
                <div>
                  <h3>
                    {entry.role} <span className={styles.co}>— {entry.company}</span>
                  </h3>
                  <p className={styles.context}>{entry.context}</p>
                </div>
                <span className={styles.badge}>{entry.badge}</span>
              </div>

              <ul className={styles.diff}>
                {entry.bullets.map((bullet) => (
                  <li key={bullet} className={styles.diffLine}>
                    <span className={`${styles.plus} mono`}>+</span>
                    <span>
                      <InlineText text={bullet} countersActive={isActive} />
                    </span>
                  </li>
                ))}
              </ul>

              <div className={styles.foot}>
                <div className={styles.tags}>
                  {entry.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                {entry.stat && (
                  <div className={styles.stat}>
                    <span className={styles.statNum}>
                      {entry.stat.prefix}
                      <Counter target={entry.stat.target} active={isActive} />
                      {entry.stat.suffix}
                    </span>
                    <span className={styles.statCap}>{entry.stat.caption}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
