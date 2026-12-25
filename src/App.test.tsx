import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

// One known question instead of whichever set combinedQuestions loads.
jest.mock("./data/combinedQuestions", () => ({
  combinedQuestions: [
    {
      id: 1,
      question: "Which AWS service stores objects?",
      answers: [
        { definition: "A. Amazon EC2", details: "runs virtual servers." },
        { definition: "B. Amazon S3", details: "stores objects." },
      ],
      correct: "B. Amazon S3",
    },
  ],
}));

describe("App", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("grades a correct answer and saves it to progress", () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Start" }));
    fireEvent.click(screen.getByText("B. Amazon S3"));
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));

    expect(screen.getByText("Correct")).toBeTruthy();
    expect(localStorage.getItem("answer-zone:correctAnswers")).toBe("[1]");
    expect(localStorage.getItem("answer-zone:incorrectAnswers")).toBeNull();
  });
});
