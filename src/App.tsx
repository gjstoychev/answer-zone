import React, { useEffect, useState } from "react";
import { combinedQuestions, quizInfo } from "./data/combinedQuestions";
import AnswerStatus from "./components/AnswerStatus";
import QuestionCard from "./components/QuestionCard";
import IncorrectList from "./components/IncorrectList";
import CircleIndicator from "./components/CircleIndicator";
import ConfirmationModal from "./components/ConfirmationModal";
import { useQuestionState } from "./hooks/useQuestionState";
import {
  loadCorrectAnswers,
  loadIncorrectAnswers,
  saveCorrectAnswers,
  saveIncorrectAnswers,
} from "./utils/progressStorage";
import {
  getRemainingIndices,
  getIncorrectQuestions,
  formatAnswers,
  isAnswerCorrect,
} from "./utils/questionsUtils";
import { IncorrectAnswerType } from "./types";
import "./App.css";

const quizQuestionIds = new Set(combinedQuestions.map((question) => question.id));
const isInQuiz = (id: number) => quizQuestionIds.has(id);

const App: React.FC = () => {
  // Saved progress also holds the answers of other question sets: those stay
  // saved, but only this quiz's answers are counted.
  const [savedCorrectAnswers, setSavedCorrectAnswers] = useState<number[]>(loadCorrectAnswers);
  const [savedIncorrectAnswers, setSavedIncorrectAnswers] =
    useState<IncorrectAnswerType[]>(loadIncorrectAnswers);
  const correctAnswers = savedCorrectAnswers.filter(isInQuiz);
  const incorrectAnswers = savedIncorrectAnswers.filter((item) => isInQuiz(item.id));
  const [showStatus, setShowStatus] = useState(true);
  const [showReport, setShowReport] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const answeredIds = [...correctAnswers, ...incorrectAnswers.map((item) => item.id)];
  const remainingIndices = getRemainingIndices(combinedQuestions, answeredIds);
  const incorrectQuestions = getIncorrectQuestions(combinedQuestions, incorrectAnswers);

  const {
    question,
    selectedAnswer,
    hasAnswered,
    setSelectedAnswer,
    setHasAnswered,
    nextQuestion,
  } = useQuestionState(combinedQuestions, remainingIndices);

  // The browser tab shows the loaded quiz's title; index.html keeps a fallback.
  useEffect(() => {
    document.title = quizInfo.title;
  }, []);

  const totalQuestions = combinedQuestions.length;
  const answeredLetters = formatAnswers(selectedAnswer);
  const correctLetters = formatAnswers(
    Array.isArray(question?.correct) ? question.correct : [question?.correct || '']
  );
  const isCorrect = question ? isAnswerCorrect(selectedAnswer, question.correct) : false;
  const completedPercentage = Math.round(
    (1 - remainingIndices.length / totalQuestions) * 100
  );
  const successRate = Math.round(
    (correctAnswers.length /
      (correctAnswers.length + incorrectAnswers.length)) *
      100
  ) || 0;

  const handleSubmit = () => {
    if (!question) return;

    if (hasAnswered) {
      nextQuestion(remainingIndices);
      return;
    }

    if (isCorrect) {
      setSavedCorrectAnswers((prev) => {
        const updatedCorrectAnswers = [...prev, question.id];
        saveCorrectAnswers(updatedCorrectAnswers);
        return updatedCorrectAnswers;
      });
    } else {
      const newIncorrectAnswer = { id: question.id, given: selectedAnswer };
      setSavedIncorrectAnswers((prev) => {
        const updatedIncorrectAnswers = [...prev, newIncorrectAnswer];
        saveIncorrectAnswers(updatedIncorrectAnswers);
        return updatedIncorrectAnswers;
      });
    }

    setHasAnswered(true);
  };

  const handleAnswerSelect = (item: string) => {
    if (!hasAnswered) {
      setSelectedAnswer((prev) =>
        Array.isArray(question?.correct)
          ? prev.includes(item)
            ? prev.filter((answer) => answer !== item)
            : [...prev, item]
          : [item]
      );
    }
  };

  const handleConfirmReset = () => {
    setIsModalOpen(false);
    setShowStatus(true);
    // Clears this quiz's answers only; other question sets keep their progress.
    setSavedCorrectAnswers((prev) => {
      const otherSetsAnswers = prev.filter((id) => !isInQuiz(id));
      saveCorrectAnswers(otherSetsAnswers);
      return otherSetsAnswers;
    });
    setSavedIncorrectAnswers((prev) => {
      const otherSetsAnswers = prev.filter((item) => !isInQuiz(item.id));
      saveIncorrectAnswers(otherSetsAnswers);
      return otherSetsAnswers;
    });

    const newRemainingIndices = combinedQuestions.map((_, index) => index);
    nextQuestion(newRemainingIndices);
  };

  const handleCancelReset = () => {
    setIsModalOpen(false);
  };

  const handleReset = () => {
    setIsModalOpen(true);
  };

  if (!question || showStatus) {
    return (
      <div className="app-wrapper">
        <AnswerStatus
          hasAnswered={false}
          isCorrect={false}
          correctLetters=""
          answeredLetters=""
          correctAnswersCount={correctAnswers.length}
          incorrectAnswersCount={incorrectAnswers.length}
          totalQuestions={totalQuestions}
          onResume={() => setShowStatus((prev) => !prev)}
        />
        <div className="quiz-status">
          {completedPercentage ? (
            <>
              <h1>Quiz {completedPercentage === 100 ? "Completed!" : "Progress"}</h1>
              <div className="progress-wrapper">
                <CircleIndicator
                  percentage={completedPercentage}
                  label="Progress %"
                />
                <CircleIndicator percentage={successRate} label="Accuracy %" />
              </div>
            </>
          ) : (
            <>
              <h1>{quizInfo.title}</h1>
              <h2 className="new-quiz-subheader">
                {totalQuestions} {quizInfo.subtitle}
              </h2>
            </>
          )}

          {showStatus && question && (
            <div className="action-button">
              <button
                className={completedPercentage ? "" : "start-new"}
                onClick={() => setShowStatus((prev) => !prev)}
              >
                {completedPercentage ? "Resume Quiz" : "Start"}
              </button>
            </div>
          )}
          {!!completedPercentage && (
            <div className="action-button">
              <button onClick={handleReset}>Reset Quiz</button>
            </div>
          )}
          {!!incorrectAnswers.length && (
            <div className="action-button">
              <button onClick={() => setShowReport((prev) => !prev)}>
                {showReport ? "Hide" : "Show" } Report
              </button>
            </div>
          )}
          {showReport && !!incorrectAnswers.length && (
            <>
              <h2 className="quiz-status-subheader">Incorrect Answers Report ({incorrectAnswers.length})</h2>
              <IncorrectList
                incorrectQuestions={incorrectQuestions}
                incorrectAnswers={incorrectAnswers}
              />
            </>
          )}
        </div>
        {isModalOpen && (
          <ConfirmationModal
            message="This action will reset all progress. Are you sure you want to proceed?"
            onConfirm={handleConfirmReset}
            onCancel={handleCancelReset}
          />
        )}
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <div className={hasAnswered ? "next" : ""}>
        <AnswerStatus
          hasAnswered={hasAnswered}
          isCorrect={isCorrect}
          correctLetters={correctLetters}
          answeredLetters={answeredLetters}
          correctAnswersCount={correctAnswers.length}
          incorrectAnswersCount={incorrectAnswers.length}
          totalQuestions={totalQuestions}
          onResume={() => setShowStatus((prev) => !prev)}
        />
        <QuestionCard
          question={question}
          hasAnswered={hasAnswered}
          selectedAnswer={selectedAnswer}
          onSelectAnswer={handleAnswerSelect}
          onGoToNextQuestion={handleSubmit}
        />
      </div>
      <button
        className="action-button"
        disabled={
          selectedAnswer.length !==
          (Array.isArray(question.correct) ? question.correct.length : 1)
        }
        onClick={handleSubmit}
      >
        {hasAnswered ? "Next" : "Submit"}
      </button>
    </div>
  );
};

export default App;
