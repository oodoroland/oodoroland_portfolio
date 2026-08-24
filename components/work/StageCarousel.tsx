"use client";

import { useEffect, useRef, useState } from "react";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";
import { InlineText } from "@/lib/inline-text";
import { onNavigate } from "@/lib/navigation-events";
import { WORK_STAGES } from "@/lib/data/work";
import styles from "./StageCarousel.module.css";

const TOTAL = WORK_STAGES.length;
const SWIPE_THRESHOLD = 40;

function pad(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

const ARROW_LEFT = (
  <svg viewBox="0 0 12 12">
    <path d="M8 1L3 6l5 5" stroke="currentColor" strokeWidth={1.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ARROW_RIGHT = (
  <svg viewBox="0 0 12 12">
    <path d="M4 1l5 5-5 5" stroke="currentColor" strokeWidth={1.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function StageCarousel() {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const { ref, isVisible } = useInViewOnce<HTMLDivElement>();
  const reducedMotion = useReducedMotion();

  function go(index: number) {
    setCurrent(((index % TOTAL) + TOTAL) % TOTAL);
    ref.current?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }

  useEffect(() => {
    return onNavigate((detail) => {
      if (detail.section === "work" && detail.stage !== undefined) go(detail.stage);
    });
  }, []);

  function handleKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowLeft") go(current - 1);
    if (event.key === "ArrowRight") go(current + 1);
  }

  function handleTouchStart(event: React.TouchEvent) {
    touchStartX.current = event.touches[0].clientX;
  }

  function handleTouchEnd(event: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const dx = event.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > SWIPE_THRESHOLD) go(dx < 0 ? current + 1 : current - 1);
    touchStartX.current = null;
  }

  return (
    <div
      ref={ref}
      className={cn("reveal", isVisible && "is-in", styles.shell)}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className={styles.index}>
        <span className="mono">
          {pad(current + 1)} / {pad(TOTAL)}
        </span>
        <div className={styles.ticks}>
          {WORK_STAGES.map((_, index) => (
            <span
              key={index}
              className={index === current ? `${styles.tick} ${styles.tickActive}` : styles.tick}
              onClick={() => go(index)}
            />
          ))}
        </div>
        <div className={styles.nav}>
          <button type="button" className={styles.arrow} aria-label="Previous project" onClick={() => go(current - 1)}>
            {ARROW_LEFT}
          </button>
          <button type="button" className={styles.arrow} aria-label="Next project" onClick={() => go(current + 1)}>
            {ARROW_RIGHT}
          </button>
        </div>
      </div>

      <div className={styles.viewport}>
        {WORK_STAGES.map((stage, index) => (
          <div
            key={stage.title}
            className={index === current ? `${styles.panel} ${styles.panelActive}` : styles.panel}
          >
            <div className={styles.head}>
              <div className={styles.title}>{stage.title}</div>
              <div className={styles.meta}>{stage.meta}</div>
              <p className={styles.desc}>{stage.desc}</p>
            </div>
            <div className={styles.body}>
              <div>
                <h5>What I built</h5>
                <ul className={styles.bullets}>
                  {stage.bullets.map((bullet) => (
                    <li key={bullet}>
                      <InlineText text={bullet} />
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h5>Stack</h5>
                <div className={styles.stack}>
                  {stage.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className={styles.footNav}>
              <button type="button" className={styles.footArrow} onClick={() => go(current - 1)}>
                {ARROW_LEFT} Previous project
              </button>
              <button type="button" className={styles.footArrow} onClick={() => go(current + 1)}>
                Next project {ARROW_RIGHT}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
