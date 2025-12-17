import { useEffect, useState } from "react";

export default function App() {
  const [inputSeconds, setInputSeconds] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("timerSeconds");
    if (saved) {
      setInputSeconds(Number(saved));
      setSecondsLeft(Number(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("timerSeconds", inputSeconds);
  }, [inputSeconds]);

  useEffect(() => {
    if (!isRunning || secondsLeft <= 0) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, secondsLeft]);

  const startTimer = () => {
    if (secondsLeft > 0) setIsRunning(true);
  };

  const pauseTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(inputSeconds);
  };

  return (
    <div style={{ padding: 40, textAlign: "center" }}>
      <h1>Таймер обратного отсчёта</h1>

      <input
        type="number"
        min="0"
        disabled={isRunning}
        value={inputSeconds}
        onChange={(e) => {
          const value = Number(e.target.value);
          setInputSeconds(value);
          setSecondsLeft(value);
        }}
      />

      <h2>{secondsLeft} сек</h2>

      <button onClick={startTimer}>Старт</button>
      <button onClick={pauseTimer}>Пауза</button>
      <button onClick={resetTimer}>Сброс</button>
    </div>
  );
}

