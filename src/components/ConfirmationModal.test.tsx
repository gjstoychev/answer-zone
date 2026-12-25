import { describe, expect, it, jest } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react";
import ConfirmationModal from "./ConfirmationModal";

describe("ConfirmationModal", () => {
  it("shows the message", () => {
    render(<ConfirmationModal message="Reset everything?" onConfirm={() => {}} onCancel={() => {}} />);
    expect(screen.getByText("Reset everything?")).toBeTruthy();
  });

  it("reports Confirm", () => {
    const onConfirm = jest.fn();
    const onCancel = jest.fn();
    render(<ConfirmationModal message="Reset?" onConfirm={onConfirm} onCancel={onCancel} />);
    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    expect(onCancel).not.toHaveBeenCalled();
  });

  it("reports Cancel", () => {
    const onConfirm = jest.fn();
    const onCancel = jest.fn();
    render(<ConfirmationModal message="Reset?" onConfirm={onConfirm} onCancel={onCancel} />);
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(onConfirm).not.toHaveBeenCalled();
  });
});
