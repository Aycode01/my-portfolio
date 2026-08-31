import { Section } from "./Section";
import { SkillGroup } from "./SkillGroup";

const groups = [
  {
    label: "Languages",
    items: ["Go", "Rust", "Python", "JavaScript", "TypeScript"],
  },
  {
    label: "Backend",
    items: ["Node.js", "FastAPI", "REST APIs", "WebSockets", "PostgreSQL"],
  },
  {
    label: "Blockchain",
    items: ["Stellar", "Soroban", "Smart Contracts"],
  },
  {
    label: "Engineering",
    items: ["Git", "GitHub", "GitHub Actions", "Testing", "CI/CD", "Docker"],
  },
  {
    label: "AI",
    items: ["LLM Applications", "AI Agents", "Prompt Engineering"],
  },
];

export function Skills() {
  return (
    <Section id="skills" index="05 / skills" title="Technical Skills">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((group) => (
          <SkillGroup key={group.label} group={group} />
        ))}
      </div>
    </Section>
  );
}
