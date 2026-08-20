import { Section } from "./Section";

const contributions = [
  {
    title: "Soroban Registry",
    summary:
      "A package manager and contract registry for the Stellar ecosystem. I have contributed inside this existing codebase rather than claiming the platform as my own product.",
    href: "https://github.com/Aycode01/Soroban-Registry",
    tags: ["Rust", "Soroban", "APIs"],
  },
];

export function OpenSource() {
  return (
    <Section id="open-source" index="03 / open source" title="Open Source">
      <p className="mb-8 max-w-2xl text-[16px] leading-8 text-muted">
        Open-source work is treated as collaboration: reading an existing
        system, making reviewable changes, and leaving the repository in a
        better state.
      </p>
      <div className="grid gap-4">
        {contributions.map((item) => (
          <a
            key={item.title}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-lg border border-border bg-surface p-6 transition-colors hover:border-fg/30"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h3 className="text-lg font-medium tracking-tight">{item.title}</h3>
              <span className="font-mono text-xs text-muted group-hover:text-fg">
                Repository ↗
              </span>
            </div>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
              {item.summary}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-border px-2 py-1 font-mono text-[11px] text-muted"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </a>
        ))}
      </div>
    </Section>
  );
}
