import { QuizInfo } from "./quizInfo";

const escapeHtml = (text: string): string =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const quizDescription = (quizInfo: QuizInfo, questionCount: number): string =>
  `${quizInfo.title}: ${questionCount} ${quizInfo.subtitle}. ` +
  "Multiple-choice, with an explanation for every answer.";

// Puts the loaded quiz into index.html at build time (vite.config.ts), so
// search engines and link previews see its title and description without
// running the app: the title, a description, the canonical address (every
// path serves the same page) and Open Graph tags.
export const withQuizHead = (
  html: string,
  quizInfo: QuizInfo,
  questionCount: number,
  siteUrl: string
): string => {
  const title = escapeHtml(quizInfo.title);
  const description = escapeHtml(quizDescription(quizInfo, questionCount));
  const url = escapeHtml(siteUrl);
  const image = escapeHtml(new URL("og-image.png", siteUrl).href);
  const tags = [
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${title}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace("</head>", `  ${tags.join("\n    ")}\n  </head>`);
};
