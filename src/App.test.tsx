import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

// Two known questions instead of whichever set combinedQuestions loads. The
// third answer of question 1 has no letter label, so it shares "A" with the
// correct answer.
jest.mock("./data/combinedQuestions", () => ({
  quizInfo: { title: "Test Quiz", subtitle: "Test Questions" },
  combinedQuestions: [
    {
      id: 1,
      question: "Which AWS service runs virtual servers?",
      answers: [
        { definition: "A. Amazon EC2", details: "runs virtual servers." },
        { definition: "B. Amazon S3", details: "stores objects." },
        { definition: "Amazon Lambda", details: "runs functions." },
      ],
      correct: "A. Amazon EC2",
    },
    {
      id: 2,
      question: "Which are storage services? Select two.",
      answers: [
        { definition: "A. Amazon S3", details: "object storage." },
        { definition: "B. Amazon VPC", details: "networking." },
        { definition: "C. Amazon EBS", details: "block storage." },
      ],
      correct: ["A. Amazon S3", "C. Amazon EBS"],
    },
  ],
}));

const CORRECT_KEY = "answer-zone:correctAnswers";
const INCORRECT_KEY = "answer-zone:incorrectAnswers";

const saved = (key: string): unknown => JSON.parse(localStorage.getItem(key) ?? "null");
const click = (text: string) => fireEvent.click(screen.getByText(text));
const clickButton = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const submitButton = () => screen.getByRole("button", { name: "Submit" });

beforeEach(() => {
  localStorage.clear();
  document.title = "";
  // Always ask the first remaining question: question 1, then question 2.
  jest.spyOn(Math, "random").mockReturnValue(0);
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("App", () => {
  it("opens on the start screen of a new quiz", () => {
    render(<App />);
    expect(screen.getByText("Test Quiz")).toBeTruthy();
    expect(screen.getByText("2 Test Questions")).toBeTruthy();
    expect(document.title).toBe("Test Quiz");
    expect(screen.queryByRole("button", { name: "Reset Quiz" })).toBeNull();
  });

  it("grades a correct answer and saves it to progress", () => {
    render(<App />);
    clickButton("Start");
    click("A. Amazon EC2");
    clickButton("Submit");

    expect(screen.getByText("Correct")).toBeTruthy();
    expect(saved(CORRECT_KEY)).toEqual([1]);
    expect(saved(INCORRECT_KEY)).toBeNull();
  });

  it("grades an answer that only shares the correct answer's first letter as wrong", () => {
    render(<App />);
    clickButton("Start");
    click("Amazon Lambda");
    clickButton("Submit");

    expect(screen.getByText("Incorrect")).toBeTruthy();
    expect(saved(INCORRECT_KEY)).toEqual([{ id: 1, given: ["Amazon Lambda"] }]);
    expect(saved(CORRECT_KEY)).toBeNull();
  });

  it("keeps one answer for a single-answer question", () => {
    render(<App />);
    clickButton("Start");
    click("B. Amazon S3");
    click("A. Amazon EC2");
    clickButton("Submit");

    expect(screen.getByText("Correct")).toBeTruthy();
  });

  it("enables Submit once as many answers are selected as are correct", () => {
    localStorage.setItem(CORRECT_KEY, "[1]");
    render(<App />);
    clickButton("Resume Quiz");

    expect(submitButton()).toHaveProperty("disabled", true);
    click("A. Amazon S3");
    expect(submitButton()).toHaveProperty("disabled", true);
    click("C. Amazon EBS");
    expect(submitButton()).toHaveProperty("disabled", false);
    click("C. Amazon EBS");
    expect(submitButton()).toHaveProperty("disabled", true);
  });

  it("goes to the next question on a click on the answered question, without changing its grade", () => {
    render(<App />);
    clickButton("Start");
    click("A. Amazon EC2");
    clickButton("Submit");
    click("B. Amazon S3");

    expect(screen.getByText("Which are storage services? Select two.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Submit" })).toBeTruthy();
    expect(saved(CORRECT_KEY)).toEqual([1]);
    expect(saved(INCORRECT_KEY)).toBeNull();
  });

  it("finishes the quiz and reports the wrong answers", () => {
    localStorage.setItem(CORRECT_KEY, "[1]");
    render(<App />);
    clickButton("Resume Quiz");
    click("A. Amazon S3");
    click("B. Amazon VPC");
    clickButton("Submit");
    expect(screen.getByText("Incorrect")).toBeTruthy();

    clickButton("Next");
    expect(screen.getByText("Quiz Completed!")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Resume Quiz" })).toBeNull();

    clickButton("Show Report");
    expect(screen.getByText("Incorrect Answers Report (1)")).toBeTruthy();
    expect(screen.getByText("Which are storage services? Select two.")).toBeTruthy();
    clickButton("Hide Report");
    expect(screen.queryByText("Incorrect Answers Report (1)")).toBeNull();
  });

  it("opens the quiz from the status bar on the start screen", () => {
    render(<App />);
    click("Questions: 0 / 2");
    expect(screen.getByText("Which AWS service runs virtual servers?")).toBeTruthy();
  });

  it("goes back to the status screen from the status bar", () => {
    render(<App />);
    clickButton("Start");
    click("Questions: 0 / 2");
    expect(screen.getByRole("button", { name: "Start" })).toBeTruthy();
  });

  it("counts only this question set's saved answers", () => {
    localStorage.setItem(CORRECT_KEY, "[1, 999]");
    localStorage.setItem(INCORRECT_KEY, JSON.stringify([{ id: 998, given: ["A. x"] }]));
    render(<App />);

    expect(screen.getByText("Questions: 1 / 2")).toBeTruthy();
    expect(screen.getByText("Correct: 1")).toBeTruthy();
    expect(screen.getByText("Incorrect: 0")).toBeTruthy();
    expect(screen.getByText("Progress")).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Show Report" })).toBeNull();
  });

  it("resets only this question set's progress after confirming", () => {
    localStorage.setItem(CORRECT_KEY, "[1, 999]");
    localStorage.setItem(INCORRECT_KEY, JSON.stringify([{ id: 998, given: ["A. x"] }]));
    render(<App />);

    clickButton("Reset Quiz");
    clickButton("Confirm");

    expect(saved(CORRECT_KEY)).toEqual([999]);
    expect(saved(INCORRECT_KEY)).toEqual([{ id: 998, given: ["A. x"] }]);
    expect(screen.getByRole("button", { name: "Start" })).toBeTruthy();
    expect(screen.queryByText("This action will reset all progress. Are you sure you want to proceed?")).toBeNull();
  });

  it("keeps progress when the reset is cancelled", () => {
    localStorage.setItem(CORRECT_KEY, "[1]");
    render(<App />);

    clickButton("Reset Quiz");
    clickButton("Cancel");

    expect(saved(CORRECT_KEY)).toEqual([1]);
    expect(screen.getByRole("button", { name: "Resume Quiz" })).toBeTruthy();
  });

  it("restores saved progress from the old storage keys", () => {
    localStorage.setItem("correctAnswers", "[1]");
    render(<App />);

    expect(screen.getByText("Questions: 1 / 2")).toBeTruthy();
    expect(localStorage.getItem("correctAnswers")).toBeNull();
    expect(saved(CORRECT_KEY)).toEqual([1]);
  });
});
