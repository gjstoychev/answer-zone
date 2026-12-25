import { describe, expect, it } from "@jest/globals";
import { quizDescription, withQuizHead } from "./quizHead";

const html = `<!doctype html>
<html lang="en">
  <head>
    <title>Answer Zone</title>
  </head>
  <body></body>
</html>`;

const info = { title: "LLM Concepts Quiz", subtitle: "Practice Questions" };
const siteUrl = "https://quiz.gshell.dev/";

describe("quizDescription", () => {
  it("names the quiz and counts its questions", () => {
    expect(quizDescription(info, 61)).toBe(
      "LLM Concepts Quiz: 61 Practice Questions. Multiple-choice, with an explanation for every answer."
    );
  });
});

describe("withQuizHead", () => {
  const result = withQuizHead(html, info, 61, siteUrl);

  it("replaces the page title with the quiz title", () => {
    expect(result).toContain("<title>LLM Concepts Quiz</title>");
    expect(result).not.toContain("<title>Answer Zone</title>");
  });

  it("adds the description and the canonical address", () => {
    expect(result).toContain(`<meta name="description" content="${quizDescription(info, 61)}" />`);
    expect(result).toContain('<link rel="canonical" href="https://quiz.gshell.dev/" />');
  });

  it("adds link-preview tags with an absolute image address", () => {
    expect(result).toContain('<meta property="og:title" content="LLM Concepts Quiz" />');
    expect(result).toContain('<meta property="og:url" content="https://quiz.gshell.dev/" />');
    expect(result).toContain('<meta property="og:image" content="https://quiz.gshell.dev/og-image.png" />');
    expect(result).toContain('<meta name="twitter:card" content="summary_large_image" />');
  });

  it("puts the tags inside the head", () => {
    const head = result.slice(0, result.indexOf("</head>"));
    expect(head).toContain('rel="canonical"');
    expect(result.indexOf("</head>")).toBeLessThan(result.indexOf("<body>"));
  });

  it("escapes HTML in the title and subtitle", () => {
    const escaped = withQuizHead(html, { title: 'Q&A "<Quiz>"', subtitle: "Cards" }, 2, siteUrl);
    expect(escaped).toContain("<title>Q&amp;A &quot;&lt;Quiz&gt;&quot;</title>");
    expect(escaped).not.toContain('"<Quiz>"');
  });
});
