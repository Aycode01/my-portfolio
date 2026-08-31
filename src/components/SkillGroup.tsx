export type SkillGroupType = {
  label: string;
  items: string[];
};

export function SkillGroup({ group }: { group: SkillGroupType }) {
  return (
    <div className="group rounded-xl border border-border bg-surface p-6 transition-all hover:border-accent/50 hover:shadow-sm">
      <h3 className="mb-5 font-mono text-[11px] tracking-widest text-accent uppercase">
        {group.label}
      </h3>
      <ul className="space-y-3 text-sm text-fg">
        {group.items.map((item) => (
          <li key={item} className="flex items-center gap-3">
            <span className="h-1.5 w-1.5 rounded-full bg-accent/40 transition-colors group-hover:bg-accent" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
