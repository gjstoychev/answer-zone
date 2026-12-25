import { useState, useCallback } from "react";
import { QuestionType } from "../types";

// A random index from the remaining ones, or null when no questions are left.
const pickRandomIndex = (remainingIndices: number[]): number | null =>
  remainingIndices.length === 0
    ? null
    : remainingIndices[Math.floor(Math.random() * remainingIndices.length)];

export const useQuestionState = (
  questions: QuestionType[],
  initialRemainingIndices: number[]
) => {
  const [questionIndex, setQuestionIndex] = useState<number | null>(() =>
    pickRandomIndex(initialRemainingIndices)
  );
  const [selectedAnswer, setSelectedAnswer] = useState<string[]>([]);
  const [hasAnswered, setHasAnswered] = useState(false);

  const question = questionIndex !== null ? questions[questionIndex] : null;

  const nextQuestion = useCallback(
    (remainingIndices: number[]) => {
      const newIndex = pickRandomIndex(remainingIndices);
      setQuestionIndex(newIndex);
      if (newIndex === null) return;
      setSelectedAnswer([]);
      setHasAnswered(false);
    },
    [setQuestionIndex, setSelectedAnswer, setHasAnswered]
  );

  return {
    questionIndex,
    question,
    selectedAnswer,
    hasAnswered,
    setSelectedAnswer,
    setHasAnswered,
    nextQuestion,
  };
};
