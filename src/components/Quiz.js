import { useState } from "react";
import QUESTIONS from "../data/questions";

const Quiz = () => {
  const [userAnswers, setUserAnswers] = useState([]);
  const activeQuestionIndex = userAnswers.length;

  const activeQuestion = QUESTIONS[activeQuestionIndex];

  return (
    <div id="quiz">
      <div id="question">
        <h2>{activeQuestion.text}</h2>

        <div id="answers">
          {activeQuestion.answers.map((answer, index) => {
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
