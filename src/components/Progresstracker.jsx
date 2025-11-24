import React from "react";
import "./Progresstracker.css";

export default function Progresstracker({ tasks = [] }) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const progressPercent = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0;

  return (
    <section className="progress-tracker">

      <h2 className="progress-title">Progress</h2>

      {/* CIRCLE PROGRESS */}
      <div className="circle-container">
        <div className="circle-outer-glow"></div>
        <div className="circle">
          {/* Wave inside */}
          <div
            className="wave"
            style={{ top: `${100 - progressPercent}%` }}
          ></div>

          <div className="circle-content">
            <h3>{progressPercent}%</h3>
            <p>Completed</p>
          </div>
        </div>
      </div>

      <p className="progress-small">
        {completedTasks}/{totalTasks} tasks completed
      </p>

    </section>
  );
}
