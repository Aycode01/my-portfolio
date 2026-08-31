export type ProjectType = {
  title: string;
  category: string;
  summary: string;
  href?: string;
  tags: string[];
  features?: string[];
};

export function ProjectCard({ project }: { project: ProjectType }) {
  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-surface p-8 transition-all duration-300 hover:border-accent hover:shadow-lg sm:p-10">
      {/* Soft background glow effect on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-soft to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      
      <div className="relative z-10 flex flex-col items-start gap-8 lg:flex-row lg:justify-between lg:gap-12">
        <div className="w-full max-w-2xl">
          <p className="mb-3 font-mono text-[11px] tracking-widest text-accent uppercase">
            {project.category}
          </p>
          <h3 className="mb-4 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
            {project.title}
          </h3>
          <p className="mb-6 text-base leading-relaxed text-muted sm:text-lg sm:leading-8">
            {project.summary}
          </p>

          {project.features && (
            <div className="mb-8 border-t border-border/50 pt-6">
              <h4 className="mb-4 font-mono text-[11px] tracking-widest text-fg uppercase">
                Key Engineering Areas
              </h4>
              <ul className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5 text-sm text-muted">
                    <svg className="h-3.5 w-3.5 shrink-0 text-accent" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <path d="M10 3L4.5 8.5L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          )}

          <ul className="mb-2 flex flex-wrap gap-2.5 sm:mb-0">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-border/50 bg-bg px-3 py-1.5 font-mono text-xs text-muted transition-colors group-hover:border-accent/30 group-hover:text-fg"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="relative z-10 lg:self-end">
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-border bg-bg px-6 py-3 text-sm font-medium transition-all duration-300 hover:border-accent hover:bg-accent hover:text-surface"
            >
              View Project
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              >
                <path d="M7 17L17 7"/>
                <path d="M7 7h10v10"/>
              </svg>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
