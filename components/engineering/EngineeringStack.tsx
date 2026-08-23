"use client";

import { useEffect, useRef, useState } from "react";
import { ENGINEERING_LAYERS } from "@/lib/data/engineering";
import { onNavigate } from "@/lib/navigation-events";
import styles from "./EngineeringStack.module.css";

export function EngineeringStack() {
  const [activeKey, setActiveKey] = useState(ENGINEERING_LAYERS[0].key);
  const bodyRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    function applyHeights() {
      Object.entries(bodyRefs.current).forEach(([key, el]) => {
        if (!el) return;
        el.style.maxHeight = key === activeKey ? `${el.scrollHeight}px` : "0px";
      });
    }
    applyHeights();
    window.addEventListener("resize", applyHeights);
    return () => window.removeEventListener("resize", applyHeights);
  }, [activeKey]);

  useEffect(() => {
    return onNavigate((detail) => {
      if (detail.section === "engineering" && detail.layer) setActiveKey(detail.layer);
    });
  }, []);

  function handleKeyDown(event: React.KeyboardEvent, key: string) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setActiveKey(key);
    }
  }

  return (
    <div className={styles.stack}>
      {ENGINEERING_LAYERS.map((layer) => {
        const isActive = layer.key === activeKey;
        return (
          <div key={layer.key} className={isActive ? `${styles.layer} ${styles.layerActive}` : styles.layer}>
            <div
              className={styles.head}
              role="button"
              tabIndex={0}
              onClick={() => setActiveKey(layer.key)}
              onKeyDown={(event) => handleKeyDown(event, layer.key)}
            >
              <span className={`${styles.n} mono`}>{layer.number}</span>
              <h3>{layer.title}</h3>
              <span className={`${styles.peek} mono`}>{layer.peek}</span>
              <span className={`${styles.arrow} mono`}>→</span>
            </div>
            <div
              className={styles.body}
              ref={(el) => {
                bodyRefs.current[layer.key] = el;
              }}
            >
              <div className={styles.bodyInner}>
                <p className={styles.intro}>{layer.intro}</p>
                <p className={styles.context}>{layer.context}</p>
                <div className={styles.tags}>
                  {layer.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
