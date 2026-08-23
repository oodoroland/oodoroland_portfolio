import { Section } from "@/components/ui/Section";
import { StageCarousel } from "./StageCarousel";

export function SelectedWork() {
  return (
    <Section
      id="work"
      number="§03"
      title="Selected work"
      lede="Three systems built end to end — architecture, implementation, and the infrastructure underneath."
    >
      <StageCarousel />
    </Section>
  );
}
