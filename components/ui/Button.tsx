import type { ReactNode } from "react";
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
  const className = [
    styles.btn,
    variant === "primary" ? styles.primary : styles.ghost,
    size === "compact" ? styles.compact : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a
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
