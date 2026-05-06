import { useState } from "react";
import Timer from "./Timer";
import Answers from "./Answers";

const Question = ({ question, onSelectedAnswer, onSkipQuestion }) => {
  const [answer, setAnswer] = useState({ selectedAnswer: "", isCorrect: null });
  let answerState = "";
  if (answer.selectedAnswer && answer.isCorrect !== null) {
    answerState = answer.isCorrect ? "correct" : "wrong";
  } else if (answer.selectedAnswer) {
    answerState = "selected";
  }

  let timer = 10000;
  if (answer.selectedAnswer) timer = 1000;
  if (answer.isCorrect !== null) timer = 2000;

  const handleSelectedAnswer = selectedAnswer => {
    setAnswer({ selectedAnswer, isCorrect: null });

    if (selectedAnswer !== null) {
      setTimeout(() => {
        const isCorrect = selectedAnswer === question.answers[0];
        setAnswer({ selectedAnswer, isCorrect });

        setTimeout(() => {
          onSelectedAnswer(selectedAnswer);
        }, 2000);
      }, 1000);
    } else {
      setAnswer({ selectedAnswer: "", isCorrect: null });
    }
  };

  return (
    <div id="question">
      <Timer
        key={question.id}
        timeout={timer}
        onTimeout={answer.selectedAnswer === "" ? onSkipQuestion : null}
        mode={answerState}
      />
      <h2>{question.text}</h2>

      <div id="answers">
        <Answers
          answers={question.answers}
          selectedAnswer={answer.selectedAnswer}
          answerState={answerState}
          onSelect={handleSelectedAnswer}
        />
      </div>
    </div>
  );
};

export default Question;
