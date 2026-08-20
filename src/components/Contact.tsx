import { Section } from "./Section";

export function Contact() {
  return (
    <Section id="contact" index="05 / contact" title="Contact">
      <div className="rounded-lg border border-border bg-surface p-6 sm:p-8">
        <p className="max-w-xl text-[16px] leading-8 text-muted">
          The most accurate view of my work is the public GitHub profile.
          Reach me there for engineering conversations, collaboration, and
          code review.
        </p>
        <a
          href="https://github.com/Aycode01"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center rounded-md bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
        >
          View GitHub
        </a>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>Ayobami Omitogun</p>
        <p className="font-mono text-xs">Built with Next.js · TypeScript · Tailwind</p>
      </div>
    </footer>
  );
}
