"use client";

import { useEffect, useRef } from "react";
import { useIsTouch } from "./useIsTouch";
import { useReducedMotion } from "./useReducedMotion";

export function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const reducedMotion = useReducedMotion();
  const isTouch = useIsTouch();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion || isTouch) return;

    function handleMouseMove(event: MouseEvent) {
      const rect = el!.getBoundingClientRect();
      const mx = event.clientX - (rect.left + rect.width / 2);
      const my = event.clientY - (rect.top + rect.height / 2);
      el!.style.transform = `translate(${(mx * 0.18).toFixed(1)}px, ${(my * 0.28).toFixed(1)}px)`;
    }

    function handleMouseLeave() {
      el!.style.transform = "";
    }

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [reducedMotion, isTouch]);

  return ref;
}
