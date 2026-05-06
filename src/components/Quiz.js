import { useState } from "react";
import QUESTIONS from "../data/questions";
import quizCompleteImg from "../assets/quiz-complete.png";

const Quiz = () => {
  const [userAnswers, setUserAnswers] = useState([]);
  const activeQuestionIndex = userAnswers.length;
  const activeQuestion = QUESTIONS[activeQuestionIndex];

  const quizIsComplete = activeQuestionIndex === QUESTIONS.length;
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
        <h2>{activeQuestion.text}</h2>

        <div id="answers">
          {shuffleAnswers.map((answer, index) => {
            return (
              <div key={index} className="answer">
                <button onClick={e => setUserAnswers(prev => [...prev, answer])}>{answer}</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Quiz;
