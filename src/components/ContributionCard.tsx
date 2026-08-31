export type ContributionType = {
  title: string;
  description: string;
  tags: string[];
};

export function ContributionCard({ item }: { item: ContributionType }) {
  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-md">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-soft to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative z-10 flex h-full flex-col">
        <h4 className="mb-3 text-[17px] font-semibold text-fg">
          {item.title}
        </h4>
        <p className="mb-6 flex-grow text-sm leading-7 text-muted">
          {item.description}
        </p>
        <ul className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-border/50 bg-bg px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-muted transition-colors group-hover:border-accent/40 group-hover:text-accent"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
