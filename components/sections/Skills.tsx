import Section from "@/components/ui/Section";
import { skills } from "@/data/portfolio";

export default function Skills() {
  const items = [...skills, ...skills]; // duplicated for a seamless loop
  return (
    <Section id="skills" title="Tech Stack">
      <div className="no-scrollbar group overflow-x-auto rounded-xl border border-line bg-surface py-3" tabIndex={0} aria-label="Technologies I use">
        <ul className="flex w-max animate-marquee gap-3 px-3 group-hover:[animation-play-state:paused] group-focus:[animation-play-state:paused]">
          {items.map(({ name, icon: Icon }, i) => (
            <li key={i} aria-hidden={i >= skills.length} className="flex items-center gap-2 rounded-md border border-line bg-bg px-3 py-1.5 text-sm">
              <Icon size={16} /> {name}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
