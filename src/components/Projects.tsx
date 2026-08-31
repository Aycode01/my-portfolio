import { Section } from "./Section";
import { ProjectCard } from "./ProjectCard";

const projects = [
  {
    title: "Stellar-IndigoPay",
    category: "Blockchain / Backend",
    summary:
      "Contributed to a blockchain-based payment platform built around the Stellar ecosystem, working across backend services, Soroban integrations, event processing, testing, and CI/CD.",
    href: "https://github.com/Aycode01/Stellar-IndigoPay",
    tags: ["Stellar", "Soroban", "Backend", "APIs", "Testing", "CI/CD"],
  },
  {
    title: "Soroban Escrow",
    category: "Smart Contract / Blockchain",
    summary:
      "Developed and improved an on-chain escrow workflow supporting job creation, acceptance, work submission, approval, cancellation, deadlines, disputes, and controlled fund release.",
    tags: ["Rust", "Soroban", "Stellar", "Smart Contracts", "Testing"],
    features: [
      "Contract state management",
      "Authorization",
      "Deadline enforcement",
      "Dispute resolution",
      "Storage management",
      "Unit testing",
      "Timeout/grace-period design"
    ],
  },
  {
    title: "TORCH",
    category: "AI / Backend / Desktop",
    summary:
      "Building a local-first desktop AI agent that connects an Electron/React interface to a FastAPI backend through WebSockets, with an LLM driving structured plans and local tools.",
    tags: ["Python", "FastAPI", "React", "Electron", "WebSockets", "LLMs"],
    features: [
      "AI agent architecture",
      "WebSocket communication",
      "Backend APIs",
      "Human-in-the-loop approval",
      "Local tool execution",
      "Desktop application architecture"
    ],
  }
];

export function Projects() {
  return (
    <Section id="projects" index="02 / featured" title="Featured Projects">
      <div className="flex flex-col gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
}
