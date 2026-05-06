import { useState, useCallback } from "react";
import QUESTIONS from "../data/questions";
import quizCompleteImg from "../assets/quiz-complete.png";
import Timer from "./Timer";

const Quiz = () => {
  const [userAnswers, setUserAnswers] = useState([]);

  const activeQuestionIndex = userAnswers.length;
  const activeQuestion = QUESTIONS[activeQuestionIndex];
  const quizIsComplete = activeQuestionIndex === QUESTIONS.length;

  const handleSelectedAnswer = useCallback(answer => {
    setUserAnswers(prev => [...prev, answer]);
  }, []);

  const handleSkipQuestion = useCallback(
    answer => {
      handleSelectedAnswer(null);
    },
    [handleSelectedAnswer],
  );

  if (quizIsComplete)
    return (
      <div id="summary">
        <img src={quizCompleteImg} alt="Trophy icon" />
        <h2>Quiz complete !</h2>
      </div>
    );

  const shuffleAnswers = [...activeQuestion.answers];
  shuffleAnswers.sort(() => Math.random() - 0.5);

  return (
    <div id="quiz">
      <div id="question">
        <Timer key={activeQuestionIndex} timeout={5000} onTimeout={handleSkipQuestion} />
        <h2>{activeQuestion.text}</h2>

        <div id="answers">
          {shuffleAnswers.map((answer, index) => {
            return (
              <div key={index} className="answer">
                <button onClick={() => handleSelectedAnswer(answer)}>{answer}</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
