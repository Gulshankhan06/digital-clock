import { useState, useEffect } from "react";

function Clock() {
  const [time, setTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const toggleFormat = () => setIs24Hour(!is24Hour);

  const formattedTime = time.toLocaleTimeString("en-US", {
    hour12: !is24Hour,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });

  const formattedDate = time.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="clock-box">
      <h1 className="time">{formattedTime}</h1>
      <p className="date">{formattedDate}</p>
      <button className="toggle-btn" onClick={toggleFormat}>
        Switch to {is24Hour ? "12-Hour" : "24-Hour"} Format
      </button>
    </div>
  );
}

export default Clock;
