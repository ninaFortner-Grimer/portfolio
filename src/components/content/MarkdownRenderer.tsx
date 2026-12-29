import ReactMarkdown from "react-markdown";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { codeToHtml } from "shiki";
import { CodeBlockClient } from "@/components/content/CodeBlockClient";

/**
 * Server-rendered Markdown pipeline with Shiki syntax highlighting.
 * Decoupled from CMS authoring format so Sanity Portable Text or Markdown
 * can feed into the same high-readability reading experience in Phase 5.
 */
interface MarkdownBlock {
  type: "markdown" | "code";
  content: string;
  language?: string;
}

function splitMarkdownAndCode(markdown: string): MarkdownBlock[] {
  const blocks: MarkdownBlock[] = [];
  const fenceRegex = /```([a-zA-Z0-9_+-]*)\r?\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = fenceRegex.exec(markdown)) !== null) {
    if (match.index > lastIndex) {
      blocks.push({
        type: "markdown",
        content: markdown.slice(lastIndex, match.index),
      });
    }
    blocks.push({
      type: "code",
      language: match[1] || "text",
      content: match[2].replace(/\n$/, ""),
    });
    lastIndex = fenceRegex.lastIndex;
  }

  if (lastIndex < markdown.length) {
    blocks.push({
      type: "markdown",
      content: markdown.slice(lastIndex),
    });
  }

  return blocks;
}

async function highlightCode(code: string, lang: string): Promise<string> {
  const safeLang = lang.toLowerCase().trim() || "text";
  try {
    return await codeToHtml(code, {
      lang: safeLang,
      theme: "tokyo-night",
    });
  } catch {
    return await codeToHtml(code, {
      lang: "text",
      theme: "tokyo-night",
    });
  }
}

export async function MarkdownRenderer({ content }: { content: string }) {
  const blocks = splitMarkdownAndCode(content);

  const rendered = await Promise.all(
    blocks.map(async (block, index) => {
      if (block.type === "code") {
        const html = await highlightCode(block.content, block.language ?? "text");
        return (
          <CodeBlockClient
            key={`code-${index}`}
            language={block.language ?? "text"}
            rawCode={block.content}
            highlightedHtml={html}
          />
        );
      }

      return (
        <ReactMarkdown
          key={`md-${index}`}
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeSlug]}
          components={{
            table: ({ children }) => (
              <div className="my-5 overflow-x-auto rounded-lg border border-[var(--border-hairline)]">
                <table className="m-0 border-0">{children}</table>
              </div>
            ),
            a: ({ href, children }) => {
              const isExternal = href?.startsWith("http");
              return (
                <a
                  href={href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                >
                  {children}
                </a>
              );
            },
          }}
        >
          {block.content}
        </ReactMarkdown>
      );
    }),
  );

  return <div className="raty-prose">{rendered}</div>;
}
