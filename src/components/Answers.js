import { useRef } from "react";

const Answers = ({ answers, selectedAnswer, answerState, onSelect }) => {
  const shuffledAnswers = useRef();

  if (!shuffledAnswers.current) {
    shuffledAnswers.current = [...answers];
    shuffledAnswers.current.sort(() => Math.random() - 0.5);
  }

  return (
    <>
      {shuffledAnswers.current.map((answer, index) => {
        const isSelected = selectedAnswer === answer;
        let cssClass = "";
        if (isSelected) {
          cssClass = answerState;
        }

        return (
          <div key={index} className="answer">
            <button className={cssClass} onClick={() => onSelect(answer)}>
              {answer}
            </button>
          </div>
        );
      })}
    </>
  );
};

export default Answers;
