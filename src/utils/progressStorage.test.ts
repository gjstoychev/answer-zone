import { beforeEach, describe, expect, it } from "@jest/globals";
import {
  loadCorrectAnswers,
  loadIncorrectAnswers,
  saveCorrectAnswers,
  saveIncorrectAnswers,
} from "./progressStorage";

beforeEach(() => {
  localStorage.clear();
});

describe("correct answers", () => {
  it("loads nothing when nothing is saved", () => {
    expect(loadCorrectAnswers()).toEqual([]);
  });

  it("loads what was saved, under the prefixed key", () => {
    saveCorrectAnswers([101, 102]);
    expect(localStorage.getItem("answer-zone:correctAnswers")).toBe("[101,102]");
    expect(loadCorrectAnswers()).toEqual([101, 102]);
  });

  it("moves progress saved under the old key", () => {
    localStorage.setItem("correctAnswers", "[7]");
    expect(loadCorrectAnswers()).toEqual([7]);
    expect(localStorage.getItem("correctAnswers")).toBeNull();
  });

  it("ignores a list with something other than ids", () => {
    localStorage.setItem("answer-zone:correctAnswers", '[1,"2"]');
    expect(loadCorrectAnswers()).toEqual([]);
  });
});

describe("incorrect answers", () => {
  it("loads nothing when nothing is saved", () => {
    expect(loadIncorrectAnswers()).toEqual([]);
  });

  it("loads what was saved", () => {
    const answers = [{ id: 103, given: ["B. y"] }];
    saveIncorrectAnswers(answers);
    expect(loadIncorrectAnswers()).toEqual(answers);
  });

  it("moves progress saved under the old key", () => {
    localStorage.setItem("incorrectAnswers", JSON.stringify([{ id: 8, given: [] }]));
    expect(loadIncorrectAnswers()).toEqual([{ id: 8, given: [] }]);
    expect(localStorage.getItem("incorrectAnswers")).toBeNull();
  });

  it.each([
    ["an item that is not an object", [1]],
    ["a null item", [null]],
    ["an id that is not a number", [{ id: "8", given: [] }]],
    ["missing given answers", [{ id: 8 }]],
    ["given answers that are not text", [{ id: 8, given: [1] }]],
    ["an object instead of a list", { id: 8, given: [] }],
  ])("ignores saved data with %s", (_case, data) => {
    localStorage.setItem("answer-zone:incorrectAnswers", JSON.stringify(data));
    expect(loadIncorrectAnswers()).toEqual([]);
  });
});
