import { describe, expect, it, jest } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import AnswerStatus from "./AnswerStatus";

const counts = {
  correctAnswersCount: 2,
  incorrectAnswersCount: 1,
  totalQuestions: 10,
};

describe("AnswerStatus", () => {
  it("shows the counts and the success rate before an answer", () => {
    const { container } = render(
      <AnswerStatus hasAnswered={false} isCorrect={false} correctLetters="" answeredLetters="" {...counts} />
    );
    expect(screen.getByText("Questions: 3 / 10")).toBeTruthy();
    expect(screen.getByText("Correct: 2")).toBeTruthy();
    expect(screen.getByText("Incorrect: 1")).toBeTruthy();
    expect(screen.getByText("67% Success Rate")).toBeTruthy();
    expect(container.firstElementChild?.className.trim()).toBe("answer-status");
  });

  it("shows a 0% success rate before any answer", () => {
    render(
      <AnswerStatus
        hasAnswered={false}
        isCorrect={false}
        correctLetters=""
        answeredLetters=""
        correctAnswersCount={0}
        incorrectAnswersCount={0}
        totalQuestions={10}
      />
    );
    expect(screen.getByText("0% Success Rate")).toBeTruthy();
  });

  it("shows a correct answer with its letters", () => {
    const { container } = render(
      <AnswerStatus hasAnswered={true} isCorrect={true} correctLetters="B" answeredLetters="B" {...counts} />
    );
    expect(screen.getByText("Correct")).toBeTruthy();
    expect(screen.getByText("Answered:")).toBeTruthy();
    expect(screen.getAllByText("B")).toHaveLength(2);
    expect(container.firstElementChild?.className).toContain("answer-correct");
  });

  it("shows a wrong answer", () => {
    const { container } = render(
      <AnswerStatus hasAnswered={true} isCorrect={false} correctLetters="B" answeredLetters="A" {...counts} />
    );
    expect(screen.getByText("Incorrect")).toBeTruthy();
    expect(container.firstElementChild?.className).toContain("answer-incorrect");
  });

  it("reports a click", () => {
    const onResume = jest.fn();
    render(
      <AnswerStatus
        hasAnswered={false}
        isCorrect={false}
        correctLetters=""
        answeredLetters=""
        {...counts}
        onResume={onResume}
      />
    );
    fireEvent.click(screen.getByText("Questions: 3 / 10"));
    expect(onResume).toHaveBeenCalledTimes(1);
  });
});
