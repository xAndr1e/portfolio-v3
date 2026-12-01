import Section from "@/components/ui/Section";
import Timeline from "@/components/ui/Timeline";
import { experience } from "@/data/portfolio";
export default function Experience() {
  return <Section id="experience" title="Work Experience"><Timeline entries={experience} /></Section>;
}
