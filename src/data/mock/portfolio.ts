import type {
  CommunityEntry,
  JournalPost,
  ProjectEntry,
  ResearchEntry,
} from "@/types/content";

export const MOCK_PROJECTS: ProjectEntry[] = [
  {
    id: "proj-1",
    slug: "template-http-inspector-lab",
    title: "[Template] Local HTTP Request Inspector & Header Auditor",
    domain: "cybersecurity",
    layoutVariant: "hero",
    dateRange: "Template · Replace via CMS",
    projectStatus: "template",
    summary:
      "Placeholder flagship project dossier demonstrating the full 14-field engineering case-study layout: problem, objectives, architecture, implementation, challenges, results, and lessons learned.",
    motivation:
      "Understanding web security starts with seeing raw HTTP traffic clearly. This placeholder slot illustrates how future security tools and web-analysis labs will be documented.",
    objectives: [
      "Parse and compare HTTP request/response headers cleanly across endpoints.",
      "Highlight missing baseline security headers with concise explanations (no noisy false positives).",
      "Export structured Markdown findings directly for CTF writeups or study logs.",
    ],
    technologies: ["Python", "TypeScript", "HTTP Semantics", "Markdown Export"],
    architectureMarkdown: `### Layered Architecture (Template Slot)

1. **Capture / Input Layer:** Accepts saved raw HTTP exchanges or controlled local lab endpoints.
2. **Parser & Normalizer:** Extracts status line, header pairs, cookies, and query parameters safely.
3. **Rule Checks:** Evaluates configurable header hygiene and authorization-note checklists.
4. **Report Renderer:** Outputs concise terminal summaries and Markdown snippets ready for the Cyber Archive.`,
    implementationMarkdown: `This template project keeps implementation notes concise and technical — showcasing code architecture decisions, trade-offs, and verified milestones once real repository code is linked in Phase 5.`,
    personalContribution:
      "[Template placeholder] Outline exact personal responsibilities, especially for team or academic projects.",
    challenges: [
      "Handling malformed headers and multi-value cookies consistently.",
      "Distinguishing informational notes from genuine security misconfigurations.",
    ],
    results:
      "Placeholder slot — no synthetic benchmarks or fabricated user metrics. Replace with real measured outcomes once implemented.",
    lessonsLearned: [
      "Clean data normalization prevents brittle downstream rules.",
      "Writing architecture notes alongside code keeps repositories approachable for reviewers.",
    ],
    githubUrl: undefined,
    demoUrl: undefined,
    docsUrl: undefined,
    gallery: [
      {
        id: "p1-g1",
        label: "Architecture Diagram Slot",
        caption: "Replace with system diagram or CLI/UI screenshot via Sanity CMS.",
        aspect: "16/9",
        kind: "diagram",
        alt: "Placeholder frame for project architecture diagram",
      },
      {
        id: "p1-g2",
        label: "Interface Preview Slot",
        caption: "Secondary screenshot slot demonstrating gallery layout.",
        aspect: "16/10",
        kind: "screenshot",
        alt: "Placeholder frame for project interface preview",
      },
    ],
    relatedWriteupSlugs: ["template-web-session-logic-audit"],
    featured: true,
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "proj-2",
    slug: "template-ratyverse-architecture",
    title: "Ratyverse — Digital Universe & Modular Portfolio Architecture",
    domain: "software",
    layoutVariant: "split",
    dateRange: "2026 · Phase 2 Prototype",
    projectStatus: "in-progress",
    summary:
      "This platform itself: a Next.js App Router, TypeScript, Tailwind CSS v4, and Shiki-powered portfolio engineered with a headless-CMS-ready repository layer and layered cosmic visual direction.",
    motivation:
      "Build a memorable personal universe that serves recruiters, security professionals, and fellow students equally well — without sacrificing readability, accessibility, or maintainability.",
    objectives: [
      "Separate presentation cleanly from editable CMS content models.",
      "Deliver an atmospheric deep-space experience with controlled performance and reduced-motion compliance.",
      "Support rich technical authoring for CTF writeups, research notes, projects, and community records.",
    ],
    technologies: ["Next.js 15", "TypeScript", "Tailwind CSS v4", "Framer Motion", "Shiki", "Sanity v3 (Planned)"],
    architectureMarkdown: `### Key Engineering Choices

- **Repository Adapter Pattern:** UI consumes typed interfaces from \`src/lib/content/\`, making Phase 5 Sanity integration seamless.
- **Zone-Aware Design Tokens:** Each section shifts lighting and atmosphere via CSS variables (\`data-zone\`) while preserving a unified black + midnight-blue identity.
- **Zero Client Highlighter Weight:** Technical code blocks are rendered via **Shiki** on the server/build pipeline.`,
    implementationMarkdown: `Currently at **Phase 2 (Visual Prototype)** with clearly labeled seed content, complete navigation, responsive layouts, live archive search/filters, and Phase 4 character composition slots.`,
    personalContribution: "Art direction, requirements architecture, and iterative development collaboration.",
    challenges: [
      "Balancing atmospheric deep-space visuals with high contrast and crisp reading typography.",
      "Designing character integration frames that stay cohesive across desktop and mobile before final art generation.",
    ],
    results: "Active Phase 2 prototype — undergoing visual review and refinement before Phase 3/4/5.",
    lessonsLearned: [
      "Typography, spacing, and hairline rhythm carry more visual credibility than excessive glowing borders.",
    ],
    githubUrl: undefined,
    demoUrl: undefined,
    docsUrl: undefined,
    gallery: [
      {
        id: "p2-g1",
        label: "Design System Snapshot",
        caption: "Token palette, zone lighting matrix & responsive layout preview.",
        aspect: "16/9",
        kind: "screenshot",
        alt: "Placeholder frame for Ratyverse design system screenshot",
      },
    ],
    relatedWriteupSlugs: [],
    featured: true,
    isPlaceholder: false,
    status: "published",
  },
  {
    id: "proj-3",
    slug: "template-algorithm-visualizer-slot",
    title: "[Template] Academic Algorithms & Graph Lab Slot",
    domain: "academic",
    layoutVariant: "standard",
    dateRange: "Template · Replace via CMS",
    projectStatus: "template",
    summary:
      "Placeholder card for a real USDB university coursework project — e.g., data structures, graph algorithms, OOP software system, or database design.",
    motivation: "Showcase academic rigor and software fundamentals alongside cybersecurity work.",
    objectives: ["Document problem statement, algorithmic complexity, and design trade-offs."],
    technologies: ["C / C++ or Java [Placeholder]", "Data Structures", "Git"],
    architectureMarkdown: `Replace with actual module diagram or class hierarchy when real coursework details are added.`,
    implementationMarkdown: `Placeholder implementation summary — edit completely in Sanity CMS without modifying code.`,
    personalContribution: "[Placeholder] Specify solo or group project scope and exact modules implemented.",
    challenges: ["[Placeholder] Record real debugging or complexity challenges encountered."],
    results: "Placeholder — no fabricated grades or evaluation scores.",
    lessonsLearned: ["Clear modular boundaries simplify testing and oral defenses."],
    gallery: [],
    relatedWriteupSlugs: [],
    featured: false,
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "proj-4",
    slug: "template-network-lab-slot",
    title: "[Template] Packet & Topology Exploration Lab",
    domain: "networking",
    layoutVariant: "standard",
    dateRange: "Template · Replace via CMS",
    projectStatus: "template",
    summary:
      "Placeholder slot for a networking or infrastructure experiment connecting protocol fundamentals to security observation.",
    motivation: "Reinforce networking coursework through inspectable, reproducible lab topologies.",
    objectives: ["Map protocol layers clearly and document packet-level behavior under controlled conditions."],
    technologies: ["TCP/IP", "DNS", "Packet Analysis", "Linux"],
    architectureMarkdown: `Placeholder topology documentation — swap with diagram image in Phase 5.`,
    implementationMarkdown: `Placeholder lab walkthrough and reproducible command notes.`,
    personalContribution: "[Placeholder] Individual or collaborative lab contribution.",
    challenges: ["Isolating expected background traffic from relevant protocol exchanges."],
    results: "Placeholder — ready for real lab repository links.",
    lessonsLearned: ["Drawing topologies first cuts debugging time in half."],
    gallery: [],
    relatedWriteupSlugs: ["template-pcap-dns-tunneling-trace"],
    featured: false,
    isPlaceholder: true,
    status: "published",
  },
];

export const MOCK_RESEARCH: ResearchEntry[] = [
  {
    id: "res-1",
    slug: "pqc-migration-open-questions",
    title: "Post-Quantum Cryptography: Migration Questions for Real-World Web Systems",
    topicArea: "pqc",
    maturityStage: "early-exploration",
    date: "2026-10-12",
    summary:
      "Early exploration notes on how hybrid post-quantum key exchange interacts with TLS certificate chains, payload sizes, and legacy middleboxes.",
    coreQuestion:
      "What practical engineering and security bottlenecks emerge when transitioning everyday web protocols toward post-quantum cryptographic standards?",
    bodyMarkdown: `> **Status Clarity:** This is an **early exploration / reading log** — not completed academic research or published findings.

## Why This Question Matters

Post-quantum cryptography is not only a mathematical transition. Larger public keys, signatures, and hybrid handshake messages affect latency, packet fragmentation, observability, and hardware constraints.

## Sub-Questions Being Tracked

1. How do hybrid classical + PQC key exchanges behave across constrained networks and strict firewalls?
2. Which "harvest now, decrypt later" threat models genuinely require urgent migration vs. longer horizons?
3. How do developers adopt crypto-agility without introducing dangerous configuration complexity?

## Reading Direction

Focusing first on foundational NIST standardization summaries, RFC drafts for hybrid TLS key exchange, and accessible intuition around lattice-based constructions.`,
    nextSteps: [
      "Summarize NIST FIPS 203 (ML-KEM) high-level design in plain language.",
      "Compare handshake size differences across classical vs. hybrid TLS traces.",
      "Track open literature on implementation pitfalls (side channels & randomness).",
    ],
    references: [
      { label: "NIST Post-Quantum Cryptography Standardization", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" },
    ],
    relatedProjectSlugs: [],
    tags: ["pqc", "cryptography", "tls", "early-exploration"],
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "res-2",
    slug: "quantum-computing-security-implications",
    title: "Quantum Computing Fundamentals & Asymmetric Security Boundaries",
    topicArea: "quantum",
    maturityStage: "reading-notes",
    date: "2026-08-21",
    summary:
      "Introductory reading notes separating realistic cryptographic implications (Shor vs. Grover) from common hype around quantum computing.",
    coreQuestion:
      "Which cryptographic assumptions actually break under large-scale fault-tolerant quantum algorithms, and which merely require adjusted key lengths?",
    bodyMarkdown: `> **Status Clarity:** Structured **reading notes** — early study foundation, not completed research.

## Grounding the Distinction

- **Public-key factoring & discrete log (RSA, ECC):** Threatened conceptually by Shor's algorithm on sufficiently capable fault-tolerant quantum machines.
- **Symmetric encryption & hashes (AES, SHA-2):** Quadratic speedup under Grover's algorithm — largely addressed via parameter sizing rather than full algorithmic replacement.

## Why Separate Hype from Math?

Clear engineering decisions require understanding exact complexity assumptions rather than headline summaries.`,
    nextSteps: [
      "Review resource estimates for fault-tolerant logical qubits in public literature.",
      "Connect notes back to CS complexity theory coursework.",
    ],
    references: [],
    relatedProjectSlugs: [],
    tags: ["quantum", "cryptography", "reading-notes"],
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "res-3",
    slug: "web-parser-differentials-question",
    title: "Parser Differentials Across Layered Web Architectures",
    topicArea: "cybersecurity",
    maturityStage: "question",
    date: "2026-07-14",
    summary:
      "Open research curiosity: how ambiguous interpretations between CDNs, proxies, WAFs, and application frameworks create recurring security flaws.",
    coreQuestion:
      "Can formal specification tests catch routing and header normalization mismatches before systems reach production?",
    bodyMarkdown: `> **Status Clarity:** **Open question** — scoped for future exploration.

Modern web stacks stack multiple parsers written in different languages and eras. When each layer makes a slightly different "helpful" assumption about whitespace, encoding, or duplicate keys, security guarantees fracture silently.`,
    nextSteps: [
      "Collect public RFC edge-case writeups and categorize recurring mismatch patterns.",
      "Consider building a small comparative lab testbed as a future project.",
    ],
    references: [],
    relatedProjectSlugs: ["template-http-inspector-lab"],
    tags: ["web-security", "parsers", "open-question"],
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "res-4",
    slug: "network-protocol-telemetry-idea",
    title: "Lightweight Anomaly Observation for Student Lab Networks",
    topicArea: "networking",
    maturityStage: "idea",
    date: "2026-06-01",
    summary:
      "Future project idea exploring interpretable statistical cues inside small educational network captures.",
    coreQuestion:
      "How simple can a transparent, explainable baseline detector be while still surfacing genuinely unusual protocol behavior?",
    bodyMarkdown: `> **Status Clarity:** **Future idea** — not started.

Interest in transparent, inspectable heuristics (entropy, periodicity, protocol state anomalies) before reaching for opaque black-box ML pipelines.`,
    nextSteps: ["Define clean synthetic dataset scenarios once networking labs expand."],
    references: [],
    relatedProjectSlugs: ["template-network-lab-slot"],
    tags: ["networking", "detection", "idea"],
    isPlaceholder: true,
    status: "published",
  },
];

export const MOCK_JOURNAL: JournalPost[] = [
  {
    id: "jr-1",
    slug: "template-building-the-ratyverse",
    title: "[Template] Designing Ratyverse: Balancing Atmosphere & Technical Credibility",
    category: "dev-log",
    publishedAt: "2026-11-04",
    excerpt:
      "Notes on why a cybersecurity student portfolio shouldn't choose between personality and engineering rigor — and how to keep dark cosmic aesthetics readable.",
    bodyMarkdown: `> **Prototype Note:** Example journal post demonstrating editorial typography, tags, reading time, and Markdown rendering.

## Starting With Structure

A memorable visual world collapses quickly if a recruiter cannot find projects, skills, or contact info within five seconds. That constraint shaped every design decision inside **Ratyverse**:

- Navigation stays plain-language and predictable.
- Deep black and midnight blue provide calm contrast instead of neon clutter.
- Subtle cosmic layers establish depth without sitting directly behind dense prose.

## What Comes Next

Once the visual prototype and browser audit pass review, the focus shifts to a consistent character bible (Phase 4) and connecting Sanity CMS (Phase 5) so publishing stays effortless.`,
    tags: ["ratyverse", "design", "dev-log"],
    relatedPostSlugs: ["template-why-document-failed-attempts"],
    featured: true,
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "jr-2",
    slug: "template-why-document-failed-attempts",
    title: "[Template] Why CTF Writeups Should Keep the Wrong Turns",
    category: "ctf-reflection",
    publishedAt: "2026-09-26",
    excerpt:
      "Clean hindsight writeups hide how investigation actually feels. Recording hypotheses that failed teaches far more than jumping straight to the payload.",
    bodyMarkdown: `> **Prototype Note:** Template reflection post — editable or replaceable via CMS.

## The Illusion of Effortless Solutions

Reading a polished writeup often makes a solution look obvious. In reality, solving an unfamiliar challenge is mostly eliminating plausible hypotheses systematically.

## A Better Note Structure

1. What did I observe first?
2. Which hypothesis felt strongest — and why did it fail?
3. What signal changed my mental model?
4. What fundamental concept should I revisit so the next case clicks faster?

That honesty also makes the archive genuinely valuable to revisit months later.`,
    tags: ["ctf", "learning", "methodology"],
    relatedPostSlugs: ["template-building-the-ratyverse"],
    featured: true,
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "jr-3",
    slug: "template-networking-is-security-foundation",
    title: "[Template] Treating Networking as a Core Security Lens",
    category: "cs-concept",
    publishedAt: "2026-08-09",
    excerpt:
      "Short study reflection on connecting university networking lectures directly to packet traces, TLS handshakes, and web debugging.",
    bodyMarkdown: `> **Prototype Note:** Template technical concept note.

Textbook diagrams of layered protocols click differently the moment you inspect real packets or debug an unexpected HTTP response code. Treating networking and security as one connected mental model turns abstract coursework into practical intuition.`,
    tags: ["networking", "cs-fundamentals", "learning-notes"],
    relatedPostSlugs: ["template-why-document-failed-attempts"],
    featured: false,
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "jr-4",
    slug: "template-draft-note-hidden",
    title: "[Draft Example] Hidden Draft State Verification",
    category: "personal",
    publishedAt: "2026-12-01",
    excerpt: "Demonstrates draft-state support in the content schema — excluded from public listings.",
    bodyMarkdown: "Draft content should never render in public listings.",
    tags: ["draft"],
    relatedPostSlugs: [],
    featured: false,
    isPlaceholder: true,
    status: "draft",
  },
];

export const MOCK_COMMUNITY: CommunityEntry[] = [
  {
    id: "com-1",
    slug: "placeholder-club-contribution",
    title: "[Placeholder] Student Technical Club / Community Role",
    entryType: "club",
    dateLabel: "Date Placeholder",
    sortDate: "2026-09-01",
    role: "Role — [To be replaced with verified role]",
    summary:
      "Dedicated showcase slot for real student club involvement, organizing activities, technical communities, or mentorship contributions at USDB or beyond.",
    description:
      "Use this structured entry to present verified clubs, communities, and ongoing teamwork without compressing them into generic resume bullets.",
    personalContribution:
      "[Placeholder] Describe concrete tasks, organizing work, technical sessions supported, or collaborative deliverables you genuinely contributed.",
    poster: {
      id: "com-1-poster",
      label: "Event / Club Poster Slot",
      caption: "Optional poster or team photo (optimized WebP/AVIF via CMS).",
      aspect: "4/3",
      kind: "poster",
      alt: "Placeholder frame for club or community poster",
    },
    links: [],
    relatedSlugs: [],
    featured: true,
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "com-2",
    slug: "placeholder-workshop-session",
    title: "[Placeholder] Workshop, Talk or Technical Event",
    entryType: "workshop",
    dateLabel: "Date Placeholder",
    sortDate: "2026-06-15",
    role: "Participant / Organizer / Contributor [Confirm via CMS]",
    summary:
      "Template card for documenting workshops attended, facilitated, or supported — with poster space, description, personal contribution, and links.",
    description:
      "Designed for events where visual posters, dates, summaries, and linked writeups belong together.",
    personalContribution:
      "[Placeholder] Add exact verified contribution and key takeaways.",
    poster: {
      id: "com-2-poster",
      label: "Workshop Poster Slot",
      caption: "Portrait or landscape event visual supported cleanly.",
      aspect: "4/3",
      kind: "poster",
      alt: "Placeholder frame for workshop poster",
    },
    links: [],
    relatedSlugs: [],
    featured: true,
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "com-3",
    slug: "placeholder-event-volunteering",
    title: "[Placeholder] Competition Organization / Volunteering Slot",
    entryType: "volunteering",
    dateLabel: "Date Placeholder",
    sortDate: "2026-03-10",
    role: "Volunteer / Collaborator [Confirm via CMS]",
    summary:
      "Template slot for hackathon logistics, university tech days, CTF event support, or open collaborations.",
    description:
      "No events or roles are fabricated. Replace or remove entries directly in Sanity CMS during Phase 5.",
    personalContribution:
      "[Placeholder] Specific responsibilities and collaboration highlights.",
    links: [],
    relatedSlugs: [],
    featured: false,
    isPlaceholder: true,
    status: "published",
  },
];
