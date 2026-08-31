export function Footer() {
  return (
    <footer className="mt-12 border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-col gap-1.5">
          <p className="font-medium text-fg">Ayobami Omitogun &copy; 2026</p>
          <p className="text-xs">Software Developer | Backend &bull; Blockchain &bull; AI</p>
        </div>
        <a
          href="https://github.com/Aycode01"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-muted transition-colors hover:text-accent"
        >
          GitHub ↗
        </a>
      </div>
    </footer>
  );
}
