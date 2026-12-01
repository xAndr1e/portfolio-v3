import Section from "@/components/ui/Section";
import Timeline from "@/components/ui/Timeline";
import { education } from "@/data/portfolio";
export default function Education() {
  return <Section id="education" title="Education"><Timeline entries={education} /></Section>;
}
