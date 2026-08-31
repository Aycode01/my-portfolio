import { Section } from "./Section";

const principles = [
  {
    num: "01",
    title: "Understand the System",
    description: "I start by understanding the existing architecture and how the affected components interact.",
  },
  {
    num: "02",
    title: "Find the Root Cause",
    description: "I focus on identifying why a problem occurs rather than only treating its symptoms.",
  },
  {
    num: "03",
    title: "Build Focused Solutions",
    description: "I prefer targeted changes that fit naturally into an existing codebase.",
  },
  {
    num: "04",
    title: "Test the Behavior",
    description: "I use unit and regression tests to verify fixes and prevent regressions.",
  },
  {
    num: "05",
    title: "Think About Failure",
    description: "I consider security, scalability, error handling, storage growth, and failure scenarios.",
  },
];

export function Approach() {
  return (
    <Section id="approach" index="04 / approach" title="How I Approach Engineering Problems">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {principles.map((principle) => (
          <div
            key={principle.num}
            className="group relative flex flex-col gap-2 rounded-2xl border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-md"
          >
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent-soft to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div className="relative z-10 flex h-full flex-col">
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-[13px] tracking-widest text-accent/70 transition-colors group-hover:text-accent">
                  {principle.num}
                </span>
                <div className="ml-4 h-px flex-grow bg-border/60 transition-colors group-hover:bg-accent/30" />
              </div>
              <h3 className="mb-3 text-[17px] font-semibold text-fg">
                {principle.title}
              </h3>
              <p className="flex-grow text-[15px] leading-7 text-muted">
                {principle.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
