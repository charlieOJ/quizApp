import { useState, useCallback } from "react";
import QUESTIONS from "../data/questions";
import Question from "./Question";
import Summary from "./Summary";

const Quiz = () => {
  const [userAnswers, setUserAnswers] = useState([]);

  const activeQuestionIndex = userAnswers.length;
  const activeQuestion = QUESTIONS[activeQuestionIndex];
  const quizIsComplete = activeQuestionIndex === QUESTIONS.length - 1;

  const handleSelectedAnswer = useCallback(answer => {
    setUserAnswers(prev => [...prev, answer]);
  }, []);

  const handleSkipQuestion = useCallback(
    answer => {
      handleSelectedAnswer(null);
    },
    [handleSelectedAnswer],
  );

  if (quizIsComplete) return <Summary userAnswers={userAnswers} />;

  return (
    <div id="quiz">
      <Question
        key={activeQuestionIndex}
        question={activeQuestion}
        onSelectedAnswer={handleSelectedAnswer}
        onSkipQuestion={handleSkipQuestion}
      />
    </div>
  );
};

export default Quiz;
