const stack = ["Go", "Rust", "Python", "TypeScript", "Stellar", "Soroban"];

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <p className="font-mono text-xs tracking-[0.18em] text-accent uppercase">
          Ayobami Omitogun · @Aycode01
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl sm:leading-[1.12] lg:text-6xl">
          Software Developer building backend, blockchain &amp; AI systems.
        </h1>
        <p className="mt-6 max-w-2xl text-[17px] leading-8 text-muted">
          I build reliable software across backend systems, blockchain
          applications, and AI-powered tools — with a focus on solving real
          engineering problems.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center rounded-md bg-fg px-4 py-2.5 text-sm font-medium text-bg transition-opacity hover:opacity-85"
          >
            View My Work
          </a>
          <a
            href="https://github.com/Aycode01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-md border border-border px-4 py-2.5 text-sm text-fg transition-colors hover:border-fg/35"
          >
            GitHub
          </a>
        </div>

        <ul
          className="mt-14 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] tracking-wide text-muted sm:text-xs"
          aria-label="Technologies"
        >
          {stack.map((item, index) => (
            <li key={item} className="flex items-center gap-3">
              {index > 0 && (
                <span className="h-3 w-px bg-border" aria-hidden />
              )}
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
