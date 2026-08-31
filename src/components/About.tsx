import { Section } from "./Section";

const interests = [
  "Backend Engineering",
  "Blockchain",
  "AI Engineering",
  "Security & Reliability",
  "Open Source",
];

export function About() {
  return (
    <Section id="about" index="01 / about" title="About Me">
      <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="max-w-2xl space-y-6 text-[16px] leading-8 text-muted">
          <p>
            I&apos;m a software developer focused on backend engineering, blockchain development, and AI-powered applications.
          </p>
          <p>
            I work primarily with Go, Rust, Python, and JavaScript/TypeScript. My experience includes building backend services, developing and testing smart contracts, improving system reliability, and contributing to open-source codebases.
          </p>
          <p>
            I&apos;m particularly interested in solving engineering problems around reliability, security, scalability, and developer experience.
          </p>
          <p>
            I enjoy working in existing codebases, understanding unfamiliar systems, identifying problems, and implementing focused solutions that can be tested and maintained.
          </p>
        </div>
        
        <aside className="flex flex-col pt-2 lg:pt-0">
          <h3 className="mb-5 font-mono text-[11px] tracking-widest text-muted uppercase">
            Engineering Interests
          </h3>
          <div className="flex flex-wrap gap-3">
            {interests.map((interest) => (
              <span
                key={interest}
                className="inline-flex cursor-default items-center rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-fg transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent shadow-sm"
              >
                {interest}
              </span>
            ))}
          </div>
        </aside>
      </div>
    </Section>
  );
}
