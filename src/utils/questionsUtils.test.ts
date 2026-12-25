import { describe, expect, it } from "@jest/globals";
import {
  formatAnswers,
  getIncorrectQuestions,
  getRemainingIndices,
  isAnswerCorrect,
} from "./questionsUtils";
import { QuestionType } from "../types";

const question = (id: number): QuestionType => ({
  id,
  question: `Question ${id}`,
  answers: [{ definition: "A. yes", details: "" }],
  correct: "A. yes",
});

const questions = [question(10), question(20), question(30)];

describe("getRemainingIndices", () => {
  it("returns every index when nothing is answered", () => {
    expect(getRemainingIndices(questions, [])).toEqual([0, 1, 2]);
  });

  it("leaves out the indices of answered question ids", () => {
    expect(getRemainingIndices(questions, [20])).toEqual([0, 2]);
  });

  it("ignores answered ids that are not in the questions", () => {
    expect(getRemainingIndices(questions, [999])).toEqual([0, 1, 2]);
  });

  it("returns nothing when every question is answered", () => {
    expect(getRemainingIndices(questions, [30, 10, 20])).toEqual([]);
  });
});

describe("getIncorrectQuestions", () => {
  it("returns the questions answered wrongly, in question order", () => {
    const result = getIncorrectQuestions(questions, [
      { id: 30, given: ["A. yes"] },
      { id: 10, given: [] },
    ]);
    expect(result.map((item) => item.id)).toEqual([10, 30]);
  });

  it("returns nothing without wrong answers", () => {
    expect(getIncorrectQuestions(questions, [])).toEqual([]);
  });
});

describe("isAnswerCorrect", () => {
  it("accepts the one correct answer", () => {
    expect(isAnswerCorrect(["B. S3"], "B. S3")).toBe(true);
  });

  it("rejects another answer", () => {
    expect(isAnswerCorrect(["A. EC2"], "B. S3")).toBe(false);
  });

  it("rejects an answer that only shares the first letter", () => {
    expect(isAnswerCorrect(["Amazon Lambda"], "A. EC2")).toBe(false);
  });

  it("accepts all correct answers in any order", () => {
    expect(isAnswerCorrect(["C. z", "A. x"], ["A. x", "C. z"])).toBe(true);
  });

  it("rejects part of the correct answers", () => {
    expect(isAnswerCorrect(["A. x"], ["A. x", "C. z"])).toBe(false);
  });

  it("rejects a wrong answer next to a correct one", () => {
    expect(isAnswerCorrect(["A. x", "B. y"], ["A. x", "C. z"])).toBe(false);
  });

  it("rejects an empty selection", () => {
    expect(isAnswerCorrect([], "A. x")).toBe(false);
  });
});

describe("formatAnswers", () => {
  it("joins the answers' first letters in alphabetical order", () => {
    expect(formatAnswers(["C. z", "A. x"])).toBe("A,C");
  });

  it("returns an empty string for no answers", () => {
    expect(formatAnswers([])).toBe("");
  });
});
