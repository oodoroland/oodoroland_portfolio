import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import styles from "./About.module.css";
import Link from "next/dist/client/link";

const WORKING_NOTES = [
  {
    title: "Technical writing",
    body: "Production engineering write-ups at oodoroland.com/writing - architecture decisions, incident post-mortems, infrastructure lessons from real systems.",
    tag: "https://oodoroland.com/writing",
  },
  {
    title: "Contributing writer",
    body: "Publishing on Medium under @rocodeify.",
    tag: "https://medium.com/@rocodeify",
  },
  {
    title: "Author",
    body: "A 17-chapter production VPS deployment playbook - go-live, security hardening, incident runbooks, operational checklists.",
    tag: "https://oodoroland.com/17-chapters",
  },
];

export function About() {
  return (
    <Section id="about" number="01" title="About">
      <Reveal className={styles.grid}>
        <div className={styles.text}>
          <p>
            I build production systems for startups and growing businesses - end
            to end. That means{" "}
            <strong>database design and API architecture</strong> on one end,
            and{" "}
            <strong>
              VPS provisioning, Nginx configuration, and SSH hardening
            </strong>{" "}
            on the other, with the frontend and payment integration in between.
            Most engineers hand off deployment. I own it, because a feature that
            isn&apos;t running safely in production isn&apos;t finished.
          </p>
          <p>
            Over the past three years that&apos;s meant designing event-sourced
            order state machines for a logistics platform, building an
            escrow-based payment system for a service marketplace, migrating a
            static site to a full MERN application, and shipping AI-driven
            features on top of GPT-4o - resume scoring, provider matching,
            inline suggestions. Different domains, same discipline: understand
            the system before touching the code.
          </p>
          <blockquote className={styles.pullQuote}>
            Not just the code - the system.
          </blockquote>
          {/* <p>
            I currently split my time between contract engineering work and{" "}
            <strong>Servyst</strong>, an AI-powered service marketplace I
            co-founded and am the sole technical decision-maker for -
            architecture, infrastructure, and product, all one accountable line.
          </p> */}
        </div>
        <aside className={styles.side}>
          <h4>Working notes</h4>
          <ul>
            {WORKING_NOTES.map((note) => (
              <li key={note.title}>
                <strong>{note.title}</strong>
                {note.body} <br />
                <a href={note.tag} target="_blank" rel="noopener noreferrer">
                  <span className={styles.tag}>{note.tag}</span>
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </Reveal>
    </Section>
  );
}
