import { QuestionType, IncorrectAnswerType } from "../types";

export const getRemainingIndices = (questions: QuestionType[], answeredIds: number[]): number[] =>
  questions.map((_, index) => index).filter((index) => !answeredIds.includes(questions[index].id));

export const getIncorrectQuestions = (
  questions: QuestionType[],
  incorrectAnswers: IncorrectAnswerType[]
): QuestionType[] =>
  questions.filter((question) => incorrectAnswers.some((item) => item.id === question.id));

// Compares whole answer texts, not their first letters: an answer whose text
// does not start with its own letter (e.g. option D written "Amazon ...") would
// otherwise be graded as option A.
export const isAnswerCorrect = (selected: string[], correct: string | string[]): boolean => {
  const expected = Array.isArray(correct) ? correct : [correct];
  return (
    selected.length === expected.length &&
    expected.every((answer) => selected.includes(answer))
  );
};

export const formatAnswers = (answers: string[]): string =>
  answers.map((answer) => answer[0]).sort().join(',');
