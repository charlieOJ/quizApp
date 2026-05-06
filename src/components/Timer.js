import { useState, useEffect } from "react";

const Timer = ({ timeout, mode, onTimeout }) => {
  const [remainingTime, setRemainingTime] = useState(timeout);

  useEffect(() => {
    const timeOut = setTimeout(onTimeout, timeout);

    return () => clearTimeout(timeOut);
  }, [onTimeout, timeout]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime(prevRemainingTime => prevRemainingTime - 100);
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return <progress max={timeout} value={remainingTime} className={mode} />;
};

export default Timer;
