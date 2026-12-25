import { describe, expect, it } from "@jest/globals";
import { render, screen } from "@testing-library/react";
import CircleIndicator from "./CircleIndicator";

const circumference = 2 * Math.PI * 50;

const progressCircle = (container: HTMLElement) => container.querySelectorAll("circle")[1];

describe("CircleIndicator", () => {
  it("shows the label's first word and the percentage", () => {
    render(<CircleIndicator percentage={25} label="Progress %" />);
    expect(screen.getByText("Progress")).toBeTruthy();
    expect(screen.getByText("25%")).toBeTruthy();
  });

  it("fills the circle by the percentage", () => {
    const { container } = render(<CircleIndicator percentage={25} label="Progress %" />);
    const offset = Number(progressCircle(container).getAttribute("stroke-dashoffset"));
    expect(offset).toBeCloseTo(circumference * 0.75);
  });

  it.each([
    [0, circumference],
    [100, 0],
  ])("draws %i%% with offset %d", (percentage, expected) => {
    const { container } = render(<CircleIndicator percentage={percentage} label="Accuracy %" />);
    expect(Number(progressCircle(container).getAttribute("stroke-dashoffset"))).toBeCloseTo(expected);
  });

  it("colours the circle by the percentage", () => {
    const { container } = render(<CircleIndicator percentage={80} label="Accuracy %" />);
    expect(progressCircle(container).getAttribute("stroke")).toBe("hsl(80, 100%, 50%)");
  });
});
