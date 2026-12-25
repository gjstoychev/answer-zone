import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";
import { act, renderHook } from "@testing-library/react";
import { useQuestionState } from "./useQuestionState";
import { QuestionType } from "../types";

const questions: QuestionType[] = [10, 20, 30].map((id) => ({
  id,
  question: `Question ${id}`,
  answers: [{ definition: "A. yes", details: "" }],
  correct: "A. yes",
}));

beforeEach(() => {
  // Always pick the first of the remaining indices.
  jest.spyOn(Math, "random").mockReturnValue(0);
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("useQuestionState", () => {
  it("starts with a question from the remaining ones", () => {
    const { result } = renderHook(() => useQuestionState(questions, [2, 1]));
    expect(result.current.questionIndex).toBe(2);
    expect(result.current.question?.id).toBe(30);
    expect(result.current.selectedAnswer).toEqual([]);
    expect(result.current.hasAnswered).toBe(false);
  });

  it("picks among all remaining indices, not only the first", () => {
    jest.spyOn(Math, "random").mockReturnValue(0.99);
    const { result } = renderHook(() => useQuestionState(questions, [0, 1]));
    expect(result.current.questionIndex).toBe(1);
  });

  it("starts without a question when none remain", () => {
    const { result } = renderHook(() => useQuestionState(questions, []));
    expect(result.current.questionIndex).toBeNull();
    expect(result.current.question).toBeNull();
  });

  it("moves to the next question and clears the answer", () => {
    const { result } = renderHook(() => useQuestionState(questions, [0]));
    act(() => {
      result.current.setSelectedAnswer(["A. yes"]);
      result.current.setHasAnswered(true);
    });

    act(() => {
      result.current.nextQuestion([1]);
    });

    expect(result.current.question?.id).toBe(20);
    expect(result.current.selectedAnswer).toEqual([]);
    expect(result.current.hasAnswered).toBe(false);
  });

  it("has no question after the last one", () => {
    const { result } = renderHook(() => useQuestionState(questions, [0]));
    act(() => {
      result.current.nextQuestion([]);
    });
    expect(result.current.question).toBeNull();
  });
});
