import { useState } from "react";

const Quiz = () => {
  const [userAnswers, setUserAnswers] = useState([]);
  const activeQuestionIndex = userAnswers.length;

  return (
    <div id="quiz">
      <div id="question-overview">
        <div id="question">
          <h2>Question ?</h2>
          <progress max="100" value="70" />
        </div>
      </div>

      <div id="answers">
        <div id="answer">
          <button>Reponse 1</button>
        </div>
        <div id="answer">
          <button>Reponse 2</button>
        </div>
        <div id="answer">
          <button>Reponse 3</button>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
