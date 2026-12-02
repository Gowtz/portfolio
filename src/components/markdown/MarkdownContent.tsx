import React from "react";

interface MarkdownContentProps {
  content: string;
}

/**
 * Renders markdown content (headings, code blocks, lists, horizontal rules, and paragraphs)
 * using the portfolio's editorial styling.
 */
export function MarkdownContent({ content }: MarkdownContentProps) {
  const lines = content.trim().split("\n");
  const elements: React.ReactNode[] = [];
  let inCodeBlock = false;
  let codeBuffer: string[] = [];
  let codeLanguage = "";

  lines.forEach((line, index) => {
    if (line.trim().startsWith("```")) {
      if (inCodeBlock) {
        elements.push(
          <div
            key={`code-${index}`}
            className="my-6 overflow-x-auto rounded-none border border-[#2D2D2D] bg-[#141414] p-5 font-mono text-xs text-[#F3F2EE]"
          >
            {codeLanguage && (
              <div className="mb-3 border-b border-[#292929] pb-2 text-[10px] uppercase text-[#777777]">
                {codeLanguage}
              </div>
            )}
            <pre>
              <code>{codeBuffer.join("\n")}</code>
            </pre>
          </div>
        );
        codeBuffer = [];
        codeLanguage = "";
        inCodeBlock = false;
      } else {
        inCodeBlock = true;
        codeLanguage = line.trim().replace("```", "");
      }
      return;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      return;
    }

    if (line.startsWith("### ")) {
      elements.push(
        <h3
          key={`h3-${index}`}
          className="mt-10 mb-4 text-2xl font-normal tracking-tight text-[#111111]"
        >
          {line.replace("### ", "")}
        </h3>
      );
      return;
    }

    if (line.startsWith("## ")) {
      elements.push(
        <h2
          key={`h2-${index}`}
          className="mt-12 mb-6 text-3xl font-light uppercase tracking-tight text-[#111111]"
        >
          {line.replace("## ", "")}
        </h2>
      );
      return;
    }

    if (line.trim() === "---") {
      elements.push(
        <hr key={`hr-${index}`} className="my-10 border-t border-[#D6D4CE]" />
      );
      return;
    }

    if (line.trim().startsWith("- ") || line.trim().startsWith("• ")) {
      const text = line.trim().replace(/^[-•]\s*/, "");
      elements.push(
        <li
          key={`li-${index}`}
          className="ml-6 list-disc text-base text-[#444444] leading-relaxed my-1"
        >
          {text}
        </li>
      );
      return;
    }

    if (/^\d+\.\s/.test(line.trim())) {
      const text = line.trim().replace(/^\d+\.\s*/, "");
      elements.push(
        <li
          key={`oli-${index}`}
          className="ml-6 list-decimal text-base text-[#444444] leading-relaxed my-1"
        >
          {text}
        </li>
      );
      return;
    }

    if (!line.trim()) {
      return;
    }

    elements.push(
      <p
        key={`p-${index}`}
        className="my-4 text-base md:text-lg text-[#444444] font-light leading-relaxed"
      >
        {line}
      </p>
    );
  });

  return <>{elements}</>;
}
