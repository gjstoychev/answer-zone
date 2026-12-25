import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import App from "./App";

// A question set file without quizInfo, read through the real getQuizInfo as
// combinedQuestions does.
jest.mock("./data/combinedQuestions", () => {
  const { getQuizInfo } =
    jest.requireActual<typeof import("./utils/quizInfo")>("./utils/quizInfo");
  const answers = [
    { definition: "A. yes", details: "" },
    { definition: "B. no", details: "" },
  ];
  const questionSetFile = {
    questions: [
      { id: 1, question: "First question", answers, correct: "A. yes" },
      { id: 2, question: "Second question", answers, correct: "B. no" },
    ],
  };
  return {
    quizInfo: getQuizInfo(questionSetFile),
    combinedQuestions: questionSetFile.questions,
  };
});

beforeEach(() => {
  localStorage.clear();
  document.title = "";
});

describe("App with a question set without quizInfo", () => {
  it("shows the default title and subtitle on the start screen", () => {
    render(<App />);
    expect(screen.getByText("Answer Zone")).toBeTruthy();
    expect(screen.getByText("2 Practice Questions")).toBeTruthy();
  });

  it("shows the default title in the browser tab", () => {
    render(<App />);
    expect(document.title).toBe("Answer Zone");
  });
});
