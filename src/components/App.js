
import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0);
  const [laps, setLaps] = useState([]);

  const intervalRef = useRef(null);
  const startTimeRef = useRef(0);
  const elapsedRef = useRef(0);
  const runningRef = useRef(false);

  // Start Timer
  const startTimer = () => {
    if (runningRef.current) return;

    runningRef.current = true;
    startTimeRef.current = Date.now();

    intervalRef.current = setInterval(() => {
      const currentTime =
        elapsedRef.current + (Date.now() - startTimeRef.current);

      setTime(currentTime);
    }, 10);
  };

  // Stop Timer
  const stopTimer = () => {
    if (!runningRef.current) return;

    elapsedRef.current += Date.now() - startTimeRef.current;

    runningRef.current = false;

    clearInterval(intervalRef.current);

    setTime(elapsedRef.current);
  };

  // Record Lap
  const lapTimer = () => {
    if (!runningRef.current) return;

    const currentTime =
      elapsedRef.current + (Date.now() - startTimeRef.current);

    setLaps((prevLaps) => [...prevLaps, currentTime]);
  };

  // Reset Timer
  const resetTimer = () => {
    clearInterval(intervalRef.current);

    runningRef.current = false;
    elapsedRef.current = 0;
    startTimeRef.current = 0;

    setTime(0);
    setLaps([]);
  };

  // Clear interval when component unmounts
  useEffect(() => {
    return () => {
      clearInterval(intervalRef.current);
    };
  }, []);

  // Format time: MM:SS:CC
  const formatTime = (milliseconds) => {
    const minutes = Math.floor(milliseconds / 60000);
    const seconds = Math.floor((milliseconds % 60000) / 1000);
    const centiseconds = Math.floor((milliseconds % 1000) / 10);

    return (
      String(minutes).padStart(2, "0") +
      ":" +
      String(seconds).padStart(2, "0") +
      ":" +
      String(centiseconds).padStart(2, "0")
    );
  };

  return (
    <div className="container">
      <h1>Lap Timer</h1>

      <div className="timer">
        {formatTime(time)}
      </div>

      <div className="buttons">
        <button onClick={startTimer}>Start</button>

        <button onClick={stopTimer}>Stop</button>

        <button onClick={lapTimer}>Lap</button>

        <button onClick={resetTimer}>Reset</button>
      </div>

      <h2>Lap Times</h2>

      <div className="laps">
        {laps.map((lap, index) => (
          <div className="lap-item" key={index}>
            <span>Lap {index + 1}</span>
            <span>{formatTime(lap)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
