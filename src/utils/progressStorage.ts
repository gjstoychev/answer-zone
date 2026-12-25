import { IncorrectAnswerType } from "../types";
import { getFromStorage, renameStorageKey, saveToStorage } from "./storageUtils";

// Saved progress holds the answers of every question set used so far; the app
// counts only the ids of the current set. The keys are prefixed because every
// app served from the same localhost port shares one localStorage.
const CORRECT_KEY = "answer-zone:correctAnswers";
const INCORRECT_KEY = "answer-zone:incorrectAnswers";

// Keys used before the prefix was added.
const LEGACY_CORRECT_KEY = "correctAnswers";
const LEGACY_INCORRECT_KEY = "incorrectAnswers";

const isIdList = (data: unknown): data is number[] =>
  Array.isArray(data) && data.every((id) => typeof id === "number");

const isIncorrectAnswer = (item: unknown): item is IncorrectAnswerType => {
  if (typeof item !== "object" || item === null) return false;
  const { id, given } = item as Record<string, unknown>;
  return (
    typeof id === "number" &&
    Array.isArray(given) &&
    given.every((answer) => typeof answer === "string")
  );
};

const isIncorrectAnswerList = (data: unknown): data is IncorrectAnswerType[] =>
  Array.isArray(data) && data.every(isIncorrectAnswer);

export const loadCorrectAnswers = (): number[] => {
  renameStorageKey(LEGACY_CORRECT_KEY, CORRECT_KEY);
  return getFromStorage(CORRECT_KEY, isIdList) ?? [];
};

export const loadIncorrectAnswers = (): IncorrectAnswerType[] => {
  renameStorageKey(LEGACY_INCORRECT_KEY, INCORRECT_KEY);
  return getFromStorage(INCORRECT_KEY, isIncorrectAnswerList) ?? [];
};

export const saveCorrectAnswers = (ids: number[]): void =>
  saveToStorage(CORRECT_KEY, ids);

export const saveIncorrectAnswers = (answers: IncorrectAnswerType[]): void =>
  saveToStorage(INCORRECT_KEY, answers);
