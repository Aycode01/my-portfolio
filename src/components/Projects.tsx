import { Section } from "./Section";

const projects = [
  {
    title: "AfriWage",
    role: "Personal project",
    summary:
      "Instant, borderless payroll for African gig workers, powered by Stellar and USDC. Public repository documenting the product direction and implementation.",
    href: "https://github.com/Aycode01/AfriWage",
    tags: ["Stellar", "USDC", "Backend"],
  },
  {
    title: "Healthy Stellar backend",
    role: "Work in an existing codebase",
    summary:
      "NestJS backend for a decentralized healthcare system built on Stellar Soroban smart contracts. This repository is a fork — I did not originate the project.",
    href: "https://github.com/Aycode01/Healthy-Stellar-backend",
    tags: ["NestJS", "Soroban", "Backend"],
  },
];

export function Projects() {
  return (
    <Section id="projects" index="02 / projects" title="Projects">
      <p className="mb-8 max-w-2xl text-[16px] leading-8 text-muted">
        Selected work. Roles are labeled so personal projects and work inside
        existing repositories stay distinct.
      </p>
      <div className="grid gap-4">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-lg border border-border bg-surface p-6 transition-colors hover:border-fg/30"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-medium tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-[11px] text-accent">
                  {project.role}
                </p>
              </div>
              <span className="font-mono text-xs text-muted transition-colors group-hover:text-fg">
                GitHub ↗
              </span>
            </div>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
              {project.summary}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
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
