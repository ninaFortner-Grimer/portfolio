import type {
  AcademicProfile,
  Certification,
  ContactLink,
  SiteProfile,
  SkillCategory,
  TimelineEntry,
} from "@/types/content";

export const MOCK_SITE_PROFILE: SiteProfile = {
  handle: "R4T3DJ",
  universeName: "Ratyverse",
  tagline: "Engineering curiosity, security investigations, and a quiet corner of deep space.",
  positioningLabel: "Computer Science Engineering Student · Developing toward Cybersecurity Engineering",
  shortIntro:
    "I'm R4T3DJ — a Computer Science Engineering student at Université Saad Dahlab Blida 1 (USDB), Algeria. Ratyverse brings together my academic path, cybersecurity archive, software projects, research questions, and community work in one evolving universe.",
  honestNote:
    "Prototype notice: structural layouts use clearly labeled placeholder entries until real content is connected via Sanity CMS in Phase 5. No grades, awards, certifications, or rankings are fabricated.",
  availabilityNote: "Open to learning collaborations, CTF teams, student events & technical conversations.",
  locationLabel: "Blida, Algeria · USDB",
  featuredWriteupSlugs: [
    "template-web-session-logic-audit",
    "template-pqc-lwe-intuition-lab",
    "template-pcap-dns-tunneling-trace",
  ],
  featuredProjectSlugs: [
    "template-http-inspector-lab",
    "template-ratyverse-architecture",
  ],
  featuredCommunitySlugs: [
    "placeholder-club-contribution",
    "placeholder-workshop-session",
  ],
  isPlaceholder: false,
};

export const MOCK_ACADEMIC_PROFILE: AcademicProfile = {
  university: "Université Saad Dahlab Blida 1 (USDB)",
  country: "Algeria",
  program: "Computer Science Engineering",
  department: "Department of Computer Science [Exact track/department to confirm in Phase 5]",
  currentLevel: "Current academic year — [To be filled via CMS]",
  focusDirection: "Software fundamentals, networking, and cybersecurity engineering",
  coursework: [
    { name: "Data Structures & Algorithms", area: "Core CS", isPlaceholder: true },
    { name: "Object-Oriented Programming", area: "Software Engineering", isPlaceholder: true },
    { name: "Operating Systems", area: "Systems", isPlaceholder: true },
    { name: "Computer Networks", area: "Infrastructure", isPlaceholder: true },
    { name: "Databases & Information Systems", area: "Data", isPlaceholder: true },
    { name: "Software Engineering Fundamentals", area: "Engineering", isPlaceholder: true },
    { name: "Discrete Mathematics & Probability", area: "Foundations", isPlaceholder: true },
  ],
  interests: [
    "Web application security & HTTP internals",
    "Applied cryptography & post-quantum concepts",
    "Networking protocols from a security perspective",
    "Linux internals & privilege boundaries",
  ],
  futureUpdates: [
    "Add exact semester / academic year & specialization track",
    "Link verified academic projects and course labs",
    "Record upcoming technical electives and research milestones",
  ],
  isPlaceholder: true,
};

export const MOCK_TIMELINE: TimelineEntry[] = [
  {
    id: "tl-1",
    title: "Computer Science Engineering at USDB",
    dateLabel: "Ongoing",
    sortDate: "2026-01-01",
    category: "academic",
    description:
      "Core foundation in algorithms, OOP, operating systems, databases, software engineering, and networking. Exact enrollment year placeholder.",
    isPlaceholder: true,
  },
  {
    id: "tl-2",
    title: "Security Focus & Cyber Archive Launch",
    dateLabel: "Template Slot",
    sortDate: "2026-04-01",
    category: "ctf",
    description:
      "Structuring CTF writeups, web security labs, networking explorations, and cryptography notes into a searchable knowledge library.",
    isPlaceholder: true,
  },
  {
    id: "tl-3",
    title: "Community Involvement & Events",
    dateLabel: "Template Slot",
    sortDate: "2026-07-01",
    category: "community",
    description:
      "Placeholder timeline slot for verified student club roles, workshops, hackathons, or volunteering entries added via CMS.",
    isPlaceholder: true,
  },
  {
    id: "tl-4",
    title: "Early Research Exploration (Crypto / PQC)",
    dateLabel: "Template Slot",
    sortDate: "2026-10-01",
    category: "milestone",
    description:
      "Ongoing reading notes and curiosity around post-quantum cryptography and security implications of emerging technologies.",
    isPlaceholder: true,
  },
];

export const MOCK_SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "sk-prog",
    slug: "programming",
    name: "Programming & Scripting",
    order: 1,
    description: "Languages used across coursework, problem solving, and small tooling experiments. Edit freely via CMS.",
    items: [
      { id: "p1", name: "C / C++", stage: "coursework", note: "Core CS & algorithmic exercises [placeholder]", isPlaceholder: true },
      { id: "p2", name: "Python", stage: "practicing", note: "Scripting, CTF automation & analysis notes [placeholder]", isPlaceholder: true },
      { id: "p3", name: "Java / OOP", stage: "coursework", note: "Object-oriented design coursework [placeholder]", isPlaceholder: true },
      { id: "p4", name: "JavaScript / TypeScript", stage: "exploring", note: "Web internals & frontend architecture [placeholder]", isPlaceholder: true },
      { id: "p5", name: "Bash / Shell", stage: "practicing", note: "Linux workflows & quick inspection pipelines [placeholder]", isPlaceholder: true },
    ],
  },
  {
    id: "sk-cyber",
    slug: "cybersecurity",
    name: "Cybersecurity Focus Areas",
    order: 2,
    description: "Developing areas centered on web security first, supported by networking, Linux, and cryptography.",
    items: [
      { id: "c1", name: "Web Security Fundamentals", stage: "practicing", note: "Priority direction: HTTP, sessions, auth, OWASP classes [placeholder]", isPlaceholder: true },
      { id: "c2", name: "Linux & OS Security Concepts", stage: "practicing", note: "Permissions, processes, file systems [placeholder]", isPlaceholder: true },
      { id: "c3", name: "Network Security & Packet Analysis", stage: "exploring", note: "TCP/IP, DNS, HTTP inspection [placeholder]", isPlaceholder: true },
      { id: "c4", name: "Cryptography & PQC Concepts", stage: "exploring", note: "Foundational primitives & reading notes [placeholder]", isPlaceholder: true },
      { id: "c5", name: "Digital Forensics & OSINT", stage: "exploring", note: "CTF-style artifact & verification practice [placeholder]", isPlaceholder: true },
    ],
  },
  {
    id: "sk-cs",
    slug: "cs-fundamentals",
    name: "Software & CS Fundamentals",
    order: 3,
    description: "Foundational computer science pillars supporting long-term engineering judgment.",
    items: [
      { id: "f1", name: "Data Structures & Algorithms", stage: "coursework", note: "Complexity, graphs, trees, problem solving [placeholder]", isPlaceholder: true },
      { id: "f2", name: "Databases & SQL", stage: "coursework", note: "Relational modeling & query mechanics [placeholder]", isPlaceholder: true },
      { id: "f3", name: "Operating Systems", stage: "coursework", note: "Scheduling, memory, synchronization [placeholder]", isPlaceholder: true },
      { id: "f4", name: "Computer Networks", stage: "coursework", note: "OSI/TCP-IP layers & transport behavior [placeholder]", isPlaceholder: true },
      { id: "f5", name: "Git & Version Control", stage: "applied", note: "Branching, collaboration & documentation [placeholder]", isPlaceholder: true },
    ],
  },
  {
    id: "sk-web",
    slug: "engineering-tools",
    name: "Systems & Engineering Tools",
    order: 4,
    description: "Placeholder slot for confirmed lab environments, debuggers, proxies, and engineering tooling.",
    items: [
      { id: "t1", name: "Linux CLI Environments", stage: "practicing", note: "Daily technical study environment [placeholder]", isPlaceholder: true },
      { id: "t2", name: "HTTP Interception Proxies", stage: "exploring", note: "Request/response debugging for web labs [placeholder]", isPlaceholder: true },
      { id: "t3", name: "Packet Capture Analysis", stage: "exploring", note: "Protocol flow tracing & verification [placeholder]", isPlaceholder: true },
      { id: "t4", name: "Markdown & Technical Docs", stage: "applied", note: "Structured writeups & architecture notes [placeholder]", isPlaceholder: true },
    ],
  },
];

export const MOCK_CERTIFICATIONS: Certification[] = [
  {
    id: "cert-slot-1",
    title: "Certification Slot — No Entries Published Yet",
    issuer: "Pending real credentials via CMS",
    dateLabel: "Placeholder",
    status: "planned",
    isPlaceholder: true,
  },
];

export const MOCK_CONTACT_LINKS: ContactLink[] = [
  {
    id: "cnt-email",
    platform: "Email",
    label: "Direct Email",
    handle: "contact@r4t3dj.placeholder",
    url: "mailto:contact@r4t3dj.placeholder",
    description: "Preferred channel for academic, internship, event, or technical inquiries.",
    isPrimary: true,
    isPlaceholder: true,
  },
  {
    id: "cnt-github",
    platform: "GitHub",
    label: "GitHub",
    handle: "github.com/[your-handle]",
    url: "https://github.com/",
    description: "Source repositories, lab tools, coursework, and technical documentation.",
    isPrimary: true,
    isPlaceholder: true,
  },
  {
    id: "cnt-linkedin",
    platform: "LinkedIn",
    label: "LinkedIn",
    handle: "linkedin.com/in/[your-handle]",
    url: "https://www.linkedin.com/",
    description: "Academic profile, engineering direction, and professional updates.",
    isPrimary: true,
    isPlaceholder: true,
  },
  {
    id: "cnt-ctf",
    platform: "CTF / Labs",
    label: "CTFtime / Practice Platforms",
    handle: "[Add verified handles in Phase 5]",
    url: "https://ctftime.org/",
    description: "Optional slot for CTFtime, Hack The Box, TryHackMe, or similar profiles.",
    isPrimary: false,
    isPlaceholder: true,
  },
];
