import { describe, expect, it } from "@jest/globals";
import { DEFAULT_QUIZ_INFO, getQuizInfo } from "./quizInfo";

const questions = [{ id: 1 }];

describe("getQuizInfo", () => {
  it("uses the set file's title and subtitle", () => {
    const setFile = { quizInfo: { title: "LLM Quiz", subtitle: "LLM Questions" }, questions };
    expect(getQuizInfo(setFile)).toEqual({ title: "LLM Quiz", subtitle: "LLM Questions" });
  });

  it("uses the defaults for a set file without quizInfo", () => {
    expect(getQuizInfo({ questions })).toEqual(DEFAULT_QUIZ_INFO);
    expect(DEFAULT_QUIZ_INFO).toEqual({ title: "Answer Zone", subtitle: "Practice Questions" });
  });

  it("fills in a missing subtitle", () => {
    expect(getQuizInfo({ quizInfo: { title: "LLM Quiz" } })).toEqual({
      title: "LLM Quiz",
      subtitle: "Practice Questions",
    });
  });

  it("fills in a missing title", () => {
    expect(getQuizInfo({ quizInfo: { subtitle: "LLM Questions" } })).toEqual({
      title: "Answer Zone",
      subtitle: "LLM Questions",
    });
  });

  it.each([
    ["an empty title", { title: "", subtitle: "  " }],
    ["a title that is not text", { title: 42, subtitle: null }],
  ])("uses the defaults for %s", (_case, quizInfo) => {
    expect(getQuizInfo({ quizInfo })).toEqual(DEFAULT_QUIZ_INFO);
  });

  it.each([null, "LLM Quiz", 42])("uses the defaults when quizInfo is %p", (quizInfo) => {
    expect(getQuizInfo({ quizInfo })).toEqual(DEFAULT_QUIZ_INFO);
  });
});
