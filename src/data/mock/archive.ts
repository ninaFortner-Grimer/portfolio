import type {
  CtfCompetition,
  CtfWriteup,
  TechnicalInvestigation,
} from "@/types/content";

export const MOCK_COMPETITIONS: CtfCompetition[] = [
  {
    id: "comp-template-1",
    slug: "placeholder-sample-ctf-a",
    name: "[Template Entry] Sample Regional / Online CTF",
    date: "2026-06-14",
    dateLabel: "Placeholder · 2026",
    mode: "team",
    teamName: "[Team Name — Replace via CMS]",
    verifiedRanking: undefined,
    solvedSummary: "Ranking & solved count intentionally left blank until real verified results are added.",
    skillsExplored: ["Web Security", "Cryptography", "Networking"],
    lessonsLearned:
      "Demonstrates the competition history ledger format. Real participations, verified rankings, and reflections will replace this slot in Phase 5.",
    officialUrl: undefined,
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "comp-template-2",
    slug: "placeholder-sample-ctf-b",
    name: "[Template Entry] University Practice Lab Series",
    date: "2026-03-22",
    dateLabel: "Placeholder · 2026",
    mode: "individual",
    verifiedRanking: undefined,
    solvedSummary: "Self-paced practice format — no fabricated leaderboard claims.",
    skillsExplored: ["Linux & OS", "Digital Forensics", "OSINT"],
    lessonsLearned:
      "Tracks independent training sets separately from team competitions, preserving clear honesty about participation mode.",
    officialUrl: undefined,
    isPlaceholder: true,
    status: "published",
  },
];

export const MOCK_WRITEUPS: CtfWriteup[] = [
  {
    id: "wu-1",
    slug: "template-web-session-logic-audit",
    title: "[Template] Session Token Parsing & Authorization Edge Case",
    competitionSlug: "placeholder-sample-ctf-a",
    competitionName: "[Template] Sample CTF A",
    category: "web",
    difficulty: "medium",
    date: "2026-09-18",
    summary:
      "A representative Web Security writeup demonstrating how headings, HTTP traces, tables, code blocks, screenshots, lessons learned, and references render inside Ratyverse.",
    challengeDescription:
      "This is a **synthetic template writeup** created solely to validate the Cyber Archive reader layout, Markdown rendering, and Shiki syntax highlighting. Replace via Sanity CMS in Phase 5.",
    objective:
      "Trace how an illustrative session middleware handles malformed cookie attributes and verify how privilege boundaries fail when parsing diverges across components.",
    initialObservations:
      "Before testing payloads, inspect response headers, cookie flags (`HttpOnly`, `SameSite`, `Path`), and whether routing normalization matches authorization checks.",
    bodyMarkdown: `> **Prototype Template Notice:** This writeup uses an illustrative synthetic example to showcase the technical reading experience. It does not represent a real competition submission or claim.

## Initial Enumeration

Start with the fundamentals: map endpoints, observe every state-changing request, and compare unauthenticated vs. authenticated responses side by side.

| Surface | Method | Auth Expected | Observation |
| :--- | :--- | :--- | :--- |
| \`/api/session/status\` | \`GET\` | Optional | Returns role metadata echoed from parsed token |
| \`/api/notes/export\` | \`GET\` | User | Checks prefix before decoding query path |
| \`/api/admin/audit\` | \`POST\` | Admin | Relies on upstream header normalization |

## Request Flow Analysis

A clean mental model beats blind fuzzing. In this template scenario, the parser splits cookies loosely on \`=\` instead of honoring the first delimiter only:

\`\`\`python
# Illustrative vulnerable parsing snippet (template example)
def parse_cookie_header(header: str) -> dict[str, str]:
    parsed = {}
    for item in header.split(";"):
        if "=" in item:
            key, value = item.split("=", 1)
            parsed[key.strip()] = value.strip()
    return parsed
\`\`\`

When a reverse proxy and an application server disagree on duplicate cookie precedence, the authorization check may inspect one value while downstream business logic trusts another.

### Verification Script

\`\`\`bash
# Template curl probe illustrating header inspection (no live target)
curl -i -sS "https://example.invalid/api/session/status" \\
  -H "Cookie: session=demo_user; session=elevated_check"
\`\`\`

## Root Cause Summary

1. **Inconsistent parsing boundary:** Two layers disagree on duplicate keys or whitespace handling.
2. **Implicit trust:** Authorization inspects raw metadata rather than a server-side session lookup verified cryptographically.
3. **Missing regression checks:** Edge cases involving duplicate or malformed headers were not covered by unit tests.

## Remediation Notes

- Prefer opaque, high-entropy server-side session IDs or strictly verified signed tokens.
- Reject ambiguous duplicate cookies explicitly at the edge proxy.
- Centralize authorization checks inside a single middleware layer right before resource access.

## Key Takeaway

Most interesting web security bugs are quiet **consistency mismatches** between two reasonable components rather than dramatic one-liners.`,
    tools: ["HTTP Proxy [Template]", "curl", "Browser DevTools", "Python 3"],
    concepts: ["Session Management", "Parser Differentials", "Authorization Boundaries", "HTTP Semantics"],
    lessonsLearned: [
      "Document HTTP headers and parser assumptions before sending active probes.",
      "Compare proxy normalization behavior directly against application routing logic.",
      "Keep notes structured so remediation follows naturally from root cause.",
    ],
    references: [
      { label: "RFC 6265 — HTTP State Management Mechanism", url: "https://datatracker.ietf.org/doc/html/rfc6265" },
      { label: "OWASP Session Management Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html" },
    ],
    gallery: [
      {
        id: "wu1-img-1",
        label: "Request / Response Sequence Placeholder",
        caption: "Screenshot slot: annotated HTTP proxy trace or architecture flow diagram.",
        aspect: "16/9",
        kind: "screenshot",
        alt: "Placeholder frame for annotated HTTP trace screenshot",
      },
    ],
    tags: ["web-security", "sessions", "http", "template"],
    relatedWriteupSlugs: ["template-pcap-dns-tunneling-trace", "template-linux-capability-notes"],
    featured: true,
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "wu-2",
    slug: "template-pqc-lwe-intuition-lab",
    title: "[Template] Toy Learning With Errors (LWE) Noise Recovery Study",
    competitionSlug: "placeholder-sample-ctf-a",
    competitionName: "[Template] Sample CTF A",
    category: "pqc",
    difficulty: "hard",
    date: "2026-08-29",
    summary:
      "Placeholder Cryptography / Post-Quantum template illustrating mathematical notes, Python Sage-style snippets, and structured parameter tables.",
    challengeDescription:
      "Synthetic template entry demonstrating how Cryptography and Post-Quantum Cryptography (PQC) writeups present equations, parameter trade-offs, and recovery scripts.",
    objective:
      "Illustrate why small error distributions are essential in LWE-style problems and what happens when noise vanishes or collapses below a threshold.",
    initialObservations:
      "When error magnitude drops to zero, the system reduces cleanly to linear algebra modulo q — solvable directly via Gaussian elimination.",
    bodyMarkdown: `> **Prototype Template Notice:** Synthetic academic/CTF template demonstrating PQC writeup formatting.

## Problem Structure

Given a public matrix $A \\in \\mathbb{Z}_q^{m \\times n}$ and vector:

\`\`\`text
b = A * s + e (mod q)
\`\`\`

Security relies on both the lattice dimension $n$ and a carefully calibrated secret error vector $e$.

| Parameter | Illustrative Role | Risk if Misconfigured |
| :--- | :--- | :--- |
| \`q\` | Prime modulus | Too small enables wrapping distortion / weak space |
| \`n\` | Secret vector length | Small dimension permits practical lattice reduction |
| \`e\` | Short error vector | Zero or biased error collapses to linear solve |

## Toy Linear Recovery Check

\`\`\`python
# Template example: solving A*s = b (mod q) when error e == 0
import numpy as np

def mod_inv(a: int, q: int) -> int:
    return pow(a, -1, q)

# Illustrative verification helper only
def check_candidate(A, s, b, q):
    return np.all(((A @ s) % q) == (b % q))
\`\`\`

## Reflection

Studying simplified toy instances makes formal PQC standards (such as ML-KEM / Kyber concepts) far more intuitive than treating them as opaque black boxes.`,
    tools: ["Python 3", "NumPy", "SageMath [Optional]"],
    concepts: ["LWE Assumption", "Modular Linear Algebra", "Noise Distributions", "Post-Quantum Cryptography"],
    lessonsLearned: [
      "Always inspect noise bounds and distribution assumptions before reaching for heavy lattice tools.",
      "Bridge intuition from toy scripts toward standard specifications carefully.",
    ],
    references: [
      { label: "NIST Post-Quantum Cryptography Project", url: "https://csrc.nist.gov/projects/post-quantum-cryptography" },
    ],
    gallery: [],
    tags: ["pqc", "cryptography", "lwe", "template"],
    relatedWriteupSlugs: ["template-web-session-logic-audit"],
    featured: true,
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "wu-3",
    slug: "template-pcap-dns-tunneling-trace",
    title: "[Template] Reading DNS Query Entropy in Packet Captures",
    competitionSlug: "placeholder-sample-ctf-b",
    competitionName: "[Template] University Practice Lab Series",
    category: "networking",
    difficulty: "easy",
    date: "2026-07-11",
    summary:
      "Placeholder Networking & Forensics walkthrough showing how DNS anomaly triage, filter syntax, and packet timelines are documented.",
    challengeDescription:
      "Synthetic template entry demonstrating packet-analysis writeups inside Ratyverse's Cyber Archive.",
    objective:
      "Separate routine background DNS noise from unusually long, high-entropy subdomain labels carrying encoded chunks.",
    initialObservations:
      "Start with protocol hierarchy statistics, query-length histograms, and unique subdomain counts per parent domain.",
    bodyMarkdown: `> **Prototype Template Notice:** Illustrative networking template entry.

## Triage Workflow

Before scrolling through thousands of packets, summarize traffic shape programmatically:

\`\`\`bash
# Example template command for inspecting DNS query lengths
tshark -r capture.pcap -Y "dns.flags.response == 0" -T fields -e dns.qry.name | sort -u | head -n 20
\`\`\`

## Indicators Worth Checking

- Repeated sequential prefixes or unusually fixed-length base32/hex labels.
- High NXDOMAIN ratios paired with predictable timing intervals.
- Queries targeting a single rare domain outside expected baseline traffic.

## Connecting Networking to Security

Networking is the substrate behind web security, incident response, and detection engineering. Reading raw frames clarifies what higher-level tools abstract away.`,
    tools: ["Wireshark", "tshark", "Python 3"],
    concepts: ["DNS Protocol", "Packet Triage", "Entropy Analysis", "Network Security"],
    lessonsLearned: [
      "Aggregate distributions first; manual inspection comes second.",
      "Document filter expressions alongside findings so analyses stay reproducible.",
    ],
    references: [
      { label: "Wireshark Display Filter Reference", url: "https://www.wireshark.org/docs/dfref/" },
    ],
    gallery: [],
    tags: ["networking", "dns", "pcap", "forensics", "template"],
    relatedWriteupSlugs: ["template-web-session-logic-audit"],
    featured: true,
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "wu-4",
    slug: "template-linux-capability-notes",
    title: "[Template] Linux File Permissions, SUID & Capability Boundaries",
    competitionSlug: "placeholder-sample-ctf-b",
    competitionName: "[Template] University Practice Lab Series",
    category: "linux",
    difficulty: "easy",
    date: "2026-05-03",
    summary:
      "Placeholder Linux & OS template covering systematic privilege-boundary enumeration and least-privilege notes.",
    challengeDescription:
      "Synthetic template entry showing how OS exploration logs fit cleanly into the Cyber Archive.",
    objective:
      "Compare traditional root/SUID trust models against fine-grained POSIX capabilities in an educational Linux lab.",
    initialObservations:
      "Understanding why a process holds an elevated capability is just as important as discovering it exists.",
    bodyMarkdown: `> **Prototype Template Notice:** Synthetic Linux exploration template.

## Enumerating Safely

\`\`\`bash
# Standard POSIX capability inspection example
getcap -r /usr/bin 2>/dev/null
\`\`\`

## Mental Model Table

| Mechanism | Granularity | Typical Audit Question |
| :--- | :--- | :--- |
| Standard \`rwx\` | User / Group / Other | Is write access granted too broadly? |
| \`SUID\` | Full owner UID | Does the binary need full privilege? |
| Capabilities | Per-operation bitmask | Can the capability be abused to read/spawn? |

## Defense Takeaway

Least privilege reduces blast radius dramatically when paired with regular baseline audits.`,
    tools: ["Linux CLI", "getcap", "stat"],
    concepts: ["Linux Capabilities", "Least Privilege", "Operating Systems"],
    lessonsLearned: [
      "Pair every security check with an OS-internals explanation of why it works.",
    ],
    references: [
      { label: "Linux capabilities(7) manual page", url: "https://man7.org/linux/man-pages/man7/capabilities.7.html" },
    ],
    gallery: [],
    tags: ["linux", "os", "permissions", "template"],
    relatedWriteupSlugs: ["template-web-session-logic-audit"],
    featured: false,
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "wu-5",
    slug: "template-forensics-metadata-timeline",
    title: "[Template] Reconstructing File Timelines & Artifact Integrity",
    competitionSlug: "placeholder-sample-ctf-b",
    competitionName: "[Template] University Practice Lab Series",
    category: "forensics",
    difficulty: "medium",
    date: "2026-04-12",
    summary:
      "Placeholder Digital Forensics note showing how hash verification, metadata checks, and evidence timelines are presented.",
    challengeDescription: "Synthetic forensics template for the Cyber Archive prototype.",
    objective: "Preserve integrity first via hashes, then cross-check embedded metadata against filesystem timestamps.",
    initialObservations: "Never analyze the sole copy of an artifact; record SHA-256 digests before inspecting contents.",
    bodyMarkdown: `> **Prototype Template Notice:** Synthetic forensics template entry.

## Integrity First

\`\`\`bash
# Record digest before any inspection step
sha256sum evidence_copy.bin > manifest.sha256
\`\`\`

## Cross-Verification Checklist

- Compare header magic bytes against declared file extensions.
- Correlate embedded metadata timestamps with archive/filesystem records.
- Flag inconsistencies explicitly rather than forcing a narrative.`,
    tools: ["sha256sum", "file", "exiftool"],
    concepts: ["Chain of Custody", "File Signatures", "Timeline Analysis"],
    lessonsLearned: ["Verification discipline keeps technical investigations trustworthy."],
    references: [],
    gallery: [],
    tags: ["forensics", "timeline", "integrity", "template"],
    relatedWriteupSlugs: ["template-pcap-dns-tunneling-trace"],
    featured: false,
    isPlaceholder: true,
    status: "published",
  },
];

export const MOCK_INVESTIGATIONS: TechnicalInvestigation[] = [
  {
    id: "inv-1",
    slug: "template-http-header-normalization",
    title: "[Template] Notes on HTTP/1.1 vs HTTP/2 Header Normalization",
    category: "web",
    date: "2026-10-02",
    summary:
      "Shorter technical investigation template comparing how proxies translate HTTP/2 pseudo-headers down to HTTP/1.1 backends.",
    question: "Where do subtle request-framing discrepancies arise when downgrading protocols across layers?",
    bodyMarkdown: `> **Prototype Template Notice:** Short technical investigation format — lighter than a full CTF writeup, designed for ongoing learning discoveries.

## Why Investigate This?

Modern deployments routinely terminate HTTP/2 or HTTP/3 at the edge and speak HTTP/1.1 internally. Understanding exact specification differences sharpens both web debugging and security auditing intuition.

## Core Differences to Track

- Case normalization and forbidden characters in header names.
- \`Content-Length\` vs. \`Transfer-Encoding\` handling across translation boundaries.
- Pseudo-header ordering and duplicate authority values.

\`\`\`text
Client --(HTTP/2 binary frames)--> Edge Proxy --(HTTP/1.1 text)--> Origin App
\`\`\`

## Next Study Step

Build a minimal local test harness comparing parser libraries directly against RFC 9110 / RFC 9113 rules.`,
    tools: ["Local Lab Proxy", "RFC Specs", "Python"],
    tags: ["http", "web-security", "protocols", "investigation"],
    references: [
      { label: "RFC 9110 — HTTP Semantics", url: "https://datatracker.ietf.org/doc/html/rfc9110" },
    ],
    relatedSlugs: ["template-web-session-logic-audit"],
    featured: true,
    isPlaceholder: true,
    status: "published",
  },
  {
    id: "inv-2",
    slug: "template-tls-handshake-field-notes",
    title: "[Template] Tracing TLS 1.3 Key Exchange Messages",
    category: "crypto",
    date: "2026-08-05",
    summary:
      "Compact lab notebook template mapping ClientHello, ServerHello, and certificate authentication steps in TLS 1.3.",
    question: "How does TLS 1.3 trim round trips while strengthening forward secrecy compared to TLS 1.2?",
    bodyMarkdown: `> **Prototype Template Notice:** Placeholder investigation entry.

## Observation Notes

TLS 1.3 removes legacy static RSA key transport and reduces the standard handshake to 1-RTT by sending key shares optimistically inside \`ClientHello\`.

## Key Concepts

- Forward secrecy via ephemeral Diffie-Hellman (ECDHE / hybrid PQC drafts).
- Encrypted handshake extensions after \`ServerHello\`.
- Clear separation between key agreement and peer authentication.`,
    tools: ["OpenSSL", "Wireshark", "RFC 8446"],
    tags: ["tls", "cryptography", "networking", "template"],
    references: [
      { label: "RFC 8446 — The Transport Layer Security (TLS) Protocol Version 1.3", url: "https://datatracker.ietf.org/doc/html/rfc8446" },
    ],
    relatedSlugs: ["template-pqc-lwe-intuition-lab"],
    featured: false,
    isPlaceholder: true,
    status: "published",
  },
];
