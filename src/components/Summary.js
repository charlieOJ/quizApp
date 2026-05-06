import quizCompleteImg from "../assets/quiz-complete.png";
import QUESTIONS from "../data/questions";

const Summary = ({ userAnswers }) => {
  const skippedAnswers = userAnswers.filter(answer => answer === null);
  const correctAnswers = userAnswers.filter((answer, i) => answer === QUESTIONS[i].answers[0]);
  const wrongAnswers = userAnswers.filter((answer, i) => answer !== QUESTIONS[i].answers[0]);

  const displayUserAnswers = () => {
    return userAnswers.map((userAnswer, index) => {
      let cssClass = "";
      if (userAnswer === null) cssClass = "skipped";
      else cssClass = QUESTIONS[index].answers[0] === userAnswer ? "correct" : "wrong";

      return (
        <li key={index}>
          <h3>{index + 1}</h3>
          <p className="question">{QUESTIONS[index].text}</p>
          <p className={`user-answer ${cssClass}`}>{userAnswer ?? "Skipped"}</p>
        </li>
      );
    });
  };

  const correctStat = Math.round((correctAnswers.length / QUESTIONS.length) * 100);
  const wrongStat = Math.round((wrongAnswers.length / QUESTIONS.length) * 100);
  const skippedStat = 100 - correctStat - wrongStat;

  return (
    <div id="summary">
      <img src={quizCompleteImg} alt="Trophy icon" />
      <h2>Quiz complete !</h2>

      <div id="summary-stats">
        <p>
          <span className="number">{skippedStat}%</span>
          <span className="text">skipped</span>
        </p>
        <p>
          <span className="number">{correctStat}%</span>
          <span className="text">answered correctly</span>
        </p>

        <p>
          <span className="number">{wrongStat}%</span>
          <span className="text">answered incorrectly</span>
        </p>
      </div>

      <ol>{displayUserAnswers()}</ol>
    </div>
  );
};

export default Summary;
