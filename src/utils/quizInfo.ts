export interface QuizInfo {
  title: string;
  subtitle: string;
}

export const DEFAULT_QUIZ_INFO: QuizInfo = {
  title: "Answer Zone",
  subtitle: "Practice Questions",
};

const textOr = (value: unknown, fallback: string): string =>
  typeof value === "string" && value.trim() ? value : fallback;

// Reads the quizInfo export of a question set file, imported as a whole
// (`import * as set from "./someSet"`). A file without quizInfo, or a title or
// subtitle that is missing, empty or not text, gets the default.
export const getQuizInfo = (questionSetFile: object): QuizInfo => {
  const { quizInfo } = questionSetFile as { quizInfo?: unknown };
  const info = (typeof quizInfo === "object" && quizInfo !== null ? quizInfo : {}) as Record<
    string,
    unknown
  >;
  return {
    title: textOr(info.title, DEFAULT_QUIZ_INFO.title),
    subtitle: textOr(info.subtitle, DEFAULT_QUIZ_INFO.subtitle),
  };
};
