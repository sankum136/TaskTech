import React, { useEffect, useState } from "react";
import "./DateTime.css";

export default function DateTime() {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const formatted = now.toLocaleString("en-IN", {
        weekday: "long",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        day: "numeric",
        month: "short",
        year: "numeric",
      });
      setCurrentTime(formatted);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return <div className="date-time">{currentTime}</div>;
}
