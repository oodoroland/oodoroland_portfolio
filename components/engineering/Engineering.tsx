import { Section } from "@/components/ui/Section";
import { EngineeringStack } from "./EngineeringStack";

export function Engineering() {
  return (
    <Section
      id="engineering"
      number="§04"
      title="Engineering"
      lede="The stack, cross-sectioned — from interface to the decisions underneath. Select a layer to open it."
    >
      <EngineeringStack />
    </Section>
  );
}
