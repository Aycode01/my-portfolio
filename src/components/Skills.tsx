import { Section } from "./Section";

const groups = [
  {
    label: "Languages",
    items: ["Go", "Rust", "Python", "JavaScript / TypeScript"],
  },
  {
    label: "Backend",
    items: ["APIs", "Backend services", "System reliability", "Testing"],
  },
  {
    label: "Blockchain",
    items: ["Smart contracts", "Soroban / Stellar", "Existing contract platforms"],
  },
  {
    label: "AI",
    items: ["AI-powered software", "Actively developing AI engineering skills"],
  },
];

export function Skills() {
  return (
    <Section id="skills" index="04 / skills" title="Skills">
      <p className="mb-8 max-w-2xl text-[16px] leading-8 text-muted">
        Capabilities I use in practice. This list stays close to the work —
        not a dump of every tool I have touched.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.label} className="rounded-lg border border-border bg-surface p-5">
            <h3 className="font-mono text-[11px] tracking-widest text-accent uppercase">
              {group.label}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-fg">
              {group.items.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-muted" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
