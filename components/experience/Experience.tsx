import { Section } from "@/components/ui/Section";
import { ExperienceLog } from "./ExperienceLog";

export function Experience() {
  return (
    <Section
      id="experience"
      number="§02"
      title="Experience"
      lede="Five engagements, one pattern: inherit ambiguity, design the system, own it through to production. Read it like a log — select an entry."
    >
      <ExperienceLog />
    </Section>
  );
}
