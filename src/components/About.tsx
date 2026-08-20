import { Section } from "./Section";

const signals = [
  {
    title: "Build software",
    body: "Hands-on work across services, APIs, and application layers — with an emphasis on code that can be read, tested, and extended.",
  },
  {
    title: "Work in existing codebases",
    body: "Comfortable contributing inside established projects: reading architecture, making scoped changes, and documenting what changed.",
  },
  {
    title: "Open-source practice",
    body: "Public GitHub work that includes both personal repositories and contributions to projects I did not start.",
  },
  {
    title: "Engineering discipline",
    body: "Security, reliability, testing, and maintainable structure are treated as part of the work — not extras.",
  },
];

export function About() {
  return (
    <Section id="about" index="01 / about" title="About">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="max-w-2xl space-y-5 text-[16px] leading-8 text-muted">
          <p>
            I am a software developer focused on backend engineering, with
            additional hands-on work in blockchain — including Soroban — and
            active development of AI engineering skills.
          </p>
          <p>
            My approach is practical: ship clear interfaces, understand the
            system before changing it, and keep claims about ownership honest.
            If I contributed to a project rather than originating it, that
            distinction stays visible.
          </p>
        </div>
        <aside className="rounded-lg border border-border bg-surface p-5">
          <p className="font-mono text-[11px] tracking-widest text-muted uppercase">
            Stack in daily use
          </p>
          <ul className="mt-4 space-y-2 font-mono text-sm text-fg">
            <li>Go</li>
            <li>Rust</li>
            <li>Python</li>
            <li>JavaScript / TypeScript</li>
          </ul>
        </aside>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {signals.map((item) => (
          <article
            key={item.title}
            className="rounded-lg border border-border bg-surface p-5 transition-colors hover:border-fg/25"
          >
            <h3 className="text-sm font-medium">{item.title}</h3>
            <p className="mt-2 text-sm leading-7 text-muted">{item.body}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
