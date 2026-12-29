import { describe, expect, it } from "vitest";
import { estimateReadingTime, extractToc, slugifyHeading } from "@/lib/markdown/utils";
import {
  contactLinkSchema,
  parseCsvList,
  projectSchema,
  safeSlugSchema,
  slugifyTitle,
  writeupSchema,
} from "@/lib/validation/schemas";

describe("validation schemas", () => {
  it("accepts clean kebab-case slugs and rejects unsafe ones", () => {
    expect(safeSlugSchema.safeParse("web-ssrf-lab-01").success).toBe(true);
    expect(safeSlugSchema.safeParse("../etc/passwd").success).toBe(false);
    expect(safeSlugSchema.safeParse("Bad Slug!").success).toBe(false);
  });

  it("rejects javascript: URLs in contact links and projects", () => {
    const badContact = contactLinkSchema.safeParse({
      platform: "Email",
      label: "Email",
      handle: "test",
      url: "javascript:alert(1)",
      description: "",
      isPrimary: true,
      isVisible: true,
      sortOrder: 1,
    });
    expect(badContact.success).toBe(false);

    const badProject = projectSchema.safeParse({
      slug: "safe-project",
      title: "Safe Project",
      category: "cybersecurity",
      summary: "Test summary",
      bodyMarkdown: "",
      technologies: ["TypeScript"],
      githubUrl: "javascript:alert(1)",
      demoUrl: "",
      docsUrl: "",
      coverImage: "",
      galleryUrls: [],
      projectDate: "2026",
      projectStatus: "in-progress",
      featured: false,
      status: "draft",
    });
    expect(badProject.success).toBe(false);
  });

  it("validates writeup entries cleanly", () => {
    const ok = writeupSchema.safeParse({
      slug: "sample-check",
      title: "Sample Check",
      platform: "Local",
      challengeName: "Alpha",
      category: "web",
      difficulty: "medium",
      publishedDate: "2026-12-29",
      summary: "Valid writeup entry.",
      bodyMarkdown: "## Notes\nHello world.",
      coverImage: "",
      tags: ["web", "http"],
      referenceLinks: [{ label: "RFC 9110", url: "https://datatracker.ietf.org/doc/html/rfc9110" }],
      featured: true,
      status: "published",
    });
    expect(ok.success).toBe(true);
  });

  it("parses CSV tags and slugifies titles deterministically", () => {
    expect(parseCsvList(" web, crypto , , pqc ")).toEqual(["web", "crypto", "pqc"]);
    expect(slugifyTitle("HTTP/2 Header Audit!!")).toBe("http2-header-audit");
  });
});

describe("markdown helpers", () => {
  it("extracts headings while ignoring code fences", () => {
    const md = `## Enumeration\n\`\`\`bash\n## not a heading\n\`\`\`\n### Cookie Check`;
    expect(extractToc(md)).toEqual([
      { id: "enumeration", text: "Enumeration", level: 2 },
      { id: "cookie-check", text: "Cookie Check", level: 3 },
    ]);
    expect(slugifyHeading("TLS 1.3 Notes!")).toBe("tls-13-notes");
    expect(estimateReadingTime("word ".repeat(420))).toBe(2);
  });
});
