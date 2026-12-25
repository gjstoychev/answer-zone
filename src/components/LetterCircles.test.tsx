import { describe, expect, it } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import LetterCircles from "./LetterCircles";

describe("LetterCircles", () => {
  it("shows the title and one circle per letter", () => {
    const { container } = render(<LetterCircles title="Correct:" letters="A,C" />);
    expect(screen.getByText("Correct:")).toBeTruthy();
    const circles = [...container.querySelectorAll(".circle")].map((circle) => circle.textContent);
    expect(circles).toEqual(["A", "C"]);
  });

  it("shows one empty circle when there are no letters", () => {
    const { container } = render(<LetterCircles title="Answered:" letters="" />);
    expect(container.querySelectorAll(".circle")).toHaveLength(1);
  });
});
