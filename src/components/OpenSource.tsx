import { Section } from "./Section";
import { ContributionCard } from "./ContributionCard";

const groupedContributions = [
  {
    category: "Smart Contract Security",
    items: [
      {
        title: "Bounded Slash History",
        description:
          "Identified the risk of unbounded SlashHistory growth in a Soroban oracle contract and worked on bounded history management to prevent excessive persistent-storage growth and potential ledger-entry-size problems.",
        tags: ["Rust", "Soroban", "Smart Contracts", "Storage", "Security"],
      },
      {
        title: "Soroban Invocation Result Validation",
        description:
          "Improved contract execution safety by validating invocation results and handling unexpected execution outcomes explicitly.",
        tags: ["Rust", "Soroban", "Error Handling", "Security"],
      },
    ],
  },
  {
    category: "Backend Reliability",
    items: [
      {
        title: "Vault Outbox Replay",
        description:
          "Investigated unbounded historical outbox replay and the scalability risks associated with retrieving and processing large numbers of events sequentially.",
        tags: ["Backend", "Databases", "Queues", "Scalability", "Reliability"],
      },
      {
        title: "Strict CORS",
        description:
          "Improved backend security by restricting cross-origin requests to explicitly configured origins.",
        tags: ["Backend", "HTTP", "Security", "Configuration"],
      },
      {
        title: "Admin Cache Purge",
        description:
          "Implemented cache invalidation functionality through an administrative backend endpoint.",
        tags: ["Backend", "APIs", "Caching", "HTTP"],
      },
      {
        title: "API Input Validation",
        description:
          "Improved API reliability by validating malformed input and returning appropriate HTTP 400 responses, with regression testing for invalid requests.",
        tags: ["APIs", "Validation", "Testing", "Error Handling"],
      },
    ],
  },
];

export function OpenSource() {
  return (
    <Section id="open-source" index="03 / open source" title="Open Source Contributions">
      <p className="mb-12 max-w-2xl text-[16px] leading-8 text-muted">
        Real engineering work across backend, blockchain, security, and reliability-focused projects.
      </p>

      <div className="flex flex-col gap-12">
        {groupedContributions.map((group) => (
          <div key={group.category} className="flex flex-col gap-6">
            <h3 className="flex items-center gap-3 text-lg font-medium tracking-tight text-fg">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent-soft text-accent">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m18 16 4-4-4-4"/>
                  <path d="m6 8-4 4 4 4"/>
                  <path d="m14.5 4-5 16"/>
                </svg>
              </span>
              {group.category}
            </h3>
            
            <div className="grid gap-4 md:grid-cols-2">
              {group.items.map((item) => (
                <ContributionCard key={item.title} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-2xl border border-accent/20 bg-accent-soft/40 p-8 text-center sm:p-12">
        <h3 className="mb-5 text-xl font-medium tracking-tight text-fg sm:text-2xl">
          I don&apos;t just build from scratch. I contribute to existing systems.
        </h3>
        <p className="mx-auto max-w-3xl text-[16px] leading-8 text-muted">
          Working in open source has taught me how to read unfamiliar codebases, understand existing design decisions, reproduce bugs, implement focused fixes, write tests, and collaborate through Git-based workflows.
        </p>
      </div>
    </Section>
  );
}
