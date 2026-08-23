"use client";

import { useEffect, useRef } from "react";
import { useIsTouch } from "@/hooks/useIsTouch";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { dispatchNavigate } from "@/lib/navigation-events";
import { DIAGRAM_EDGES, DIAGRAM_NODES, DIAGRAM_PACKETS } from "./system-diagram-data";
import styles from "./SystemDiagram.module.css";

const NODE_HEIGHT = 38;

function activateNode(node: (typeof DIAGRAM_NODES)[number], reducedMotion: boolean) {
  if (!node.targetSection) return;
  const section = document.getElementById(node.targetSection);
  if (!section) return;

  section.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });

  if (node.targetLayer) {
    setTimeout(
      () => dispatchNavigate({ section: node.targetSection!, layer: node.targetLayer }),
      reducedMotion ? 0 : 400
    );
  } else if (node.targetStage !== undefined) {
    dispatchNavigate({ section: node.targetSection, stage: node.targetStage });
  }
}

export function SystemDiagram() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(SVGGElement | null)[]>([]);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouch();

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || reducedMotion || isTouch) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame: number;

    function handleMouseMove(event: MouseEvent) {
      const rect = wrap!.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    }

    function handleMouseLeave() {
      targetX = 0;
      targetY = 0;
    }

    function loop() {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      DIAGRAM_NODES.forEach((node, index) => {
        const el = nodeRefs.current[index];
        if (!el) return;
        const dx = currentX * node.depth * 7;
        const dy = currentY * node.depth * 7;
        el.setAttribute("transform", `translate(${(node.x + dx).toFixed(2)},${(node.y + dy).toFixed(2)})`);
      });

      frame = requestAnimationFrame(loop);
    }

    wrap.addEventListener("mousemove", handleMouseMove);
    wrap.addEventListener("mouseleave", handleMouseLeave);
    frame = requestAnimationFrame(loop);

    return () => {
      wrap.removeEventListener("mousemove", handleMouseMove);
      wrap.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(frame);
    };
  }, [reducedMotion, isTouch]);

  return (
    <div className={styles.heroSystem}>
      <div className={styles.inner} ref={wrapRef}>
        <svg className={styles.svg} viewBox="0 0 480 520" xmlns="http://www.w3.org/2000/svg">
          <g>
            {DIAGRAM_EDGES.map((edge) => (
              <path key={edge.id} id={edge.id} className={styles.edge} d={edge.d} />
            ))}
          </g>

          {!reducedMotion && (
            <g>
              {DIAGRAM_PACKETS.map((packet) => (
                <circle
                  key={packet.edgeId}
                  className={packet.variant === "alt" ? `${styles.packet} ${styles.packetAlt}` : styles.packet}
                  r={packet.radius}
                >
                  <animateMotion dur={packet.duration} repeatCount="indefinite" begin={packet.begin}>
                    <mpath href={`#${packet.edgeId}`} />
                  </animateMotion>
                </circle>
              ))}
            </g>
          )}

          <g>
            {DIAGRAM_NODES.map((node, index) => (
              <g
                key={node.id}
                ref={(el) => {
                  nodeRefs.current[index] = el;
                }}
                className={node.clickable ? `${styles.node} ${styles.nodeClickable}` : styles.node}
                tabIndex={node.clickable ? 0 : undefined}
                role={node.clickable ? "link" : undefined}
                transform={`translate(${node.x},${node.y})`}
                onClick={node.clickable ? () => activateNode(node, reducedMotion) : undefined}
                onKeyDown={
                  node.clickable
                    ? (event) => {
                        if (event.key === "Enter" || event.key === " ") {
                          event.preventDefault();
                          activateNode(node, reducedMotion);
                        }
                      }
                    : undefined
                }
              >
                <rect
                  className={node.isCore ? `${styles.box} ${styles.boxCore}` : styles.box}
                  x={0}
                  y={0}
                  width={node.width}
                  height={NODE_HEIGHT}
                  rx={2}
                />
                <text
                  className={node.isCore ? `${styles.label} ${styles.labelCore}` : styles.label}
                  x={14}
                  y={24}
                >
                  {node.label}
                </text>
              </g>
            ))}
          </g>
        </svg>
      </div>
      <p className={styles.caption}>FIG. 01 — REQUEST LIFECYCLE, AS SHIPPED</p>
    </div>
  );
}
