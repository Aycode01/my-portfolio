import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contact" index="06 / contact" title="Let's Build Something">
      <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12 text-center lg:text-left">
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
          <p className="max-w-xl text-[18px] leading-8 text-muted">
            I&apos;m interested in backend, blockchain, AI, and open-source opportunities.
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-end">
            <a
              href="https://github.com/Aycode01"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-fg px-6 py-3 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5 hover:shadow-md"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/omitogun-ayobami-877a48231"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-6 py-3 text-sm font-medium text-fg transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-sm"
            >
              LinkedIn
            </a>
            <a
              href="mailto:omitogunr6@gmail.com"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-6 py-3 text-sm font-medium text-fg transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent hover:shadow-sm"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

