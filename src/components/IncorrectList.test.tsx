import { describe, expect, it } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import IncorrectList from "./IncorrectList";
import { QuestionType } from "../types";

const answers = [
  { definition: "A. x", details: "" },
  { definition: "B. y", details: "" },
  { definition: "C. z", details: "" },
];

const questions: QuestionType[] = [
  { id: 1, question: "Single question", answers, correct: "C. z" },
  { id: 2, question: "Multi question", answers, correct: ["A. x", "C. z"] },
];

const circleLetters = (container: HTMLElement) =>
  [...container.querySelectorAll(".general-answers-status")].map((status) =>
    [...status.querySelectorAll(".circle")].map((circle) => circle.textContent).join(",")
  );

describe("IncorrectList", () => {
  it("shows each wrongly answered question", () => {
    render(
      <IncorrectList
        incorrectQuestions={questions}
        incorrectAnswers={[
          { id: 1, given: ["B. y"] },
          { id: 2, given: ["A. x", "B. y"] },
        ]}
      />
    );
    expect(screen.getByText("Single question")).toBeTruthy();
    expect(screen.getByText("Multi question")).toBeTruthy();
    expect(screen.getAllByText("Answered:")).toHaveLength(2);
  });

  it("shows the given and the correct letters of each question", () => {
    const { container } = render(
      <IncorrectList
        incorrectQuestions={questions}
        incorrectAnswers={[
          { id: 1, given: ["B. y"] },
          { id: 2, given: ["A. x", "B. y"] },
        ]}
      />
    );
    // Each status holds the answered circles, then the correct ones.
    expect(circleLetters(container)).toEqual(["B,C", "A,B,A,C"]);
  });

  it("marks the given answers as wrong and the correct ones as correct", () => {
    render(
      <IncorrectList incorrectQuestions={[questions[0]]} incorrectAnswers={[{ id: 1, given: ["B. y"] }]} />
    );
    expect(screen.getByText("B. y").closest("p")?.className).toBe("wrong");
    expect(screen.getByText("C. z").closest("p")?.className).toBe("correct");
    expect(screen.getByText("A. x").closest("p")?.className).toBe("skipped");
  });

  it("shows a question without a saved answer as unanswered", () => {
    const { container } = render(
      <IncorrectList incorrectQuestions={[questions[0]]} incorrectAnswers={[]} />
    );
    expect(screen.getByText("B. y").closest("p")?.className).toBe("skipped");
    // An empty "Answered" circle (LetterCircles draws one for no letters), then C.
    expect(circleLetters(container)).toEqual([",C"]);
  });

  it("shows nothing without wrong answers", () => {
    const { container } = render(<IncorrectList incorrectQuestions={[]} incorrectAnswers={[]} />);
    expect(container.childElementCount).toBe(0);
  });
});
