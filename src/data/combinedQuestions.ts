import { getQuizInfo } from "../utils/quizInfo";

// Import the question set file as a whole: its quizInfo (title and subtitle)
// is read from it, and a file without one gets the defaults ("Answer Zone").
// When combining several sets, read quizInfo from one of them.
import * as questionSet from "./llmQuestionsSetOne";

export const quizInfo = getQuizInfo(questionSet);
export const combinedQuestions = [...questionSet.llmQuestionsSetOne];
