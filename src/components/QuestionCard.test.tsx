import { describe, expect, it, jest } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import QuestionCard from "./QuestionCard";

const single = {
  id: 1,
  question: "Which AWS service stores objects?",
  answers: [
    { definition: "A. Amazon EC2", details: "runs virtual servers." },
    { definition: "B. Amazon S3", details: "stores objects." },
    { definition: "C. Amazon VPC", details: "is a private network." },
  ],
  correct: "B. Amazon S3",
};

const multi = {
  ...single,
  id: 2,
  question: "Which are storage services? Select two.",
  correct: ["B. Amazon S3", "C. Amazon VPC"],
};

const answerClass = (text: string) => screen.getByText(text).closest("p")?.className;

describe("QuestionCard", () => {
  it("shows the question and its answers", () => {
    render(<QuestionCard question={single} hasAnswered={false} selectedAnswer={[]} />);
    expect(screen.getByText("Which AWS service stores objects?")).toBeTruthy();
    expect(screen.getByText("A. Amazon EC2")).toBeTruthy();
    expect(screen.getByText("C. Amazon VPC")).toBeTruthy();
  });

  it("marks the selected answer before the question is answered", () => {
    render(<QuestionCard question={single} hasAnswered={false} selectedAnswer={["A. Amazon EC2"]} />);
    expect(answerClass("A. Amazon EC2")).toBe("selected active");
    expect(answerClass("B. Amazon S3")).toBe("active");
  });

  it("reports the clicked answer", () => {
    const onSelectAnswer = jest.fn();
    render(
      <QuestionCard
        question={single}
        hasAnswered={false}
        selectedAnswer={[]}
        onSelectAnswer={onSelectAnswer}
      />
    );
    fireEvent.click(screen.getByText("C. Amazon VPC"));
    expect(onSelectAnswer).toHaveBeenCalledWith("C. Amazon VPC");
  });

  it("marks correct, wrong and skipped answers after answering", () => {
    render(<QuestionCard question={single} hasAnswered={true} selectedAnswer={["A. Amazon EC2"]} />);
    expect(answerClass("A. Amazon EC2")).toBe("wrong");
    expect(answerClass("B. Amazon S3")).toBe("correct");
    expect(answerClass("C. Amazon VPC")).toBe("skipped");
  });

  it("marks every correct answer of a multi-answer question", () => {
    render(<QuestionCard question={multi} hasAnswered={true} selectedAnswer={["B. Amazon S3"]} />);
    expect(answerClass("A. Amazon EC2")).toBe("skipped");
    expect(answerClass("B. Amazon S3")).toBe("correct");
    expect(answerClass("C. Amazon VPC")).toBe("correct");
  });

  it("goes to the next question on a click once answered", () => {
    const onGoToNextQuestion = jest.fn();
    render(
      <QuestionCard
        question={single}
        hasAnswered={true}
        selectedAnswer={["B. Amazon S3"]}
        onGoToNextQuestion={onGoToNextQuestion}
      />
    );
    fireEvent.click(screen.getByText("Which AWS service stores objects?"));
    expect(onGoToNextQuestion).toHaveBeenCalledTimes(1);
  });

  it("does not go to the next question before it is answered", () => {
    const onGoToNextQuestion = jest.fn();
    render(
      <QuestionCard
        question={single}
        hasAnswered={false}
        selectedAnswer={[]}
        onGoToNextQuestion={onGoToNextQuestion}
      />
    );
    fireEvent.click(screen.getByText("Which AWS service stores objects?"));
    expect(onGoToNextQuestion).not.toHaveBeenCalled();
  });

  it("ignores clicks when it has no handlers", () => {
    render(<QuestionCard question={single} hasAnswered={true} selectedAnswer={[]} />);
    expect(() => fireEvent.click(screen.getByText("B. Amazon S3"))).not.toThrow();
  });
});
