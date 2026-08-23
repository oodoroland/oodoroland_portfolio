"use client";

import type { ReactNode } from "react";
import { useMagnetic } from "@/hooks/useMagnetic";
import { cn } from "@/lib/cn";
import styles from "./Button.module.css";

type ButtonVariant = "primary" | "ghost";
type ButtonSize = "default" | "compact";

interface ButtonProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  download?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

export function Button({
  href,
  variant = "primary",
  size = "default",
  external = false,
  download = false,
  icon,
  children,
}: ButtonProps) {
  const ref = useMagnetic<HTMLAnchorElement>();
  const className = cn(
    styles.btn,
    variant === "primary" ? styles.primary : styles.ghost,
    size === "compact" && styles.compact
  );

  return (
    <a
      ref={ref}
      href={href}
      className={className}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      download={download || undefined}
    >
      {children}
      {icon}
    </a>
  );
}
