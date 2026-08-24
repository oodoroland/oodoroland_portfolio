"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import styles from "./SiteNav.module.css";

const NAV_LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#engineering", label: "Engineering" },
  { href: "#about", label: "About" },
  { href: "#resume", label: "Resume" },
  { href: "#contact", label: "Contact" },
];

const MOBILE_LINKS = [
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#engineering", label: "Engineering" },
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#resume", label: "Resume" },
  { href: "#contact", label: "Contact" },
];

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection();
  const progress = useScrollProgress();

  return (
    <header className={styles.nav}>
      <Container className={styles.inner}>
        <a href="#top" className={styles.brand}>
          <Image src="/oodor.png" alt="Roland Oodo" width={679} height={162} className={styles.logo} priority />
          {/* <span className={styles.role}>/ Software Engineer</span> */}
        </a>

        <nav className={styles.links} aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={
                activeId === link.href.slice(1)
                  ? `${styles.link} ${styles.active}`
                  : styles.link
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className={styles.cta}>
          <span className={styles.resumeLink}>
            <Button href="/resume.pdf" variant="ghost" size="compact" external>
              Resume
            </Button>
          </span>
          <button
            type="button"
            className={styles.toggle}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </Container>

      <div className={styles.progress} style={{ width: `${progress}%` }} />

      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ""}`}>
        {MOBILE_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
}
