import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { CONTACT_LINKS } from "@/lib/data/contact";
import styles from "./Contact.module.css";

const ARROW_ICON = (
  <svg viewBox="0 0 16 16" fill="none">
    <path
      d="M4 12L12 4M6 4h6v6"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export function Contact() {
  return (
    <Section id="contact" number="07" title="Contact">
      <Reveal className={styles.grid}>
        <p className={styles.lead}>
          Open to remote roles worldwide, and on-site opportunities where it makes sense
          <span className={styles.amp}>.</span> Reach out directly.
        </p>
        <div className={styles.links}>
          {CONTACT_LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener" : undefined}
            >
              <span>
                {link.label} <span className={styles.k}>{link.meta}</span>
              </span>
              {ARROW_ICON}
            </a>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
