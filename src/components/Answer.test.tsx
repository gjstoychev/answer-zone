import { describe, expect, it, jest } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import Answer from "./Answer";

const answer = { definition: "B. Amazon S3", details: "stores objects." };

describe("Answer", () => {
  it("shows only the answer before the question is answered", () => {
    render(<Answer answer={answer} className="active" hasAnswered={false} onClick={() => {}} />);
    const text = screen.getByText("B. Amazon S3");
    expect(text.className).toBe("details");
    expect(text.closest("p")?.className).toBe("active");
    expect(screen.queryByText(/stores objects/)).toBeNull();
  });

  it("shows the explanation after the question is answered", () => {
    render(<Answer answer={answer} className="correct" hasAnswered={true} onClick={() => {}} />);
    expect(screen.getByText("B. Amazon S3").className).toBe("definition");
    expect(screen.getByText(/stores objects/)).toBeTruthy();
  });

  it("reports a click", () => {
    const onClick = jest.fn();
    render(<Answer answer={answer} className="active" hasAnswered={false} onClick={onClick} />);
    fireEvent.click(screen.getByText("B. Amazon S3"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
