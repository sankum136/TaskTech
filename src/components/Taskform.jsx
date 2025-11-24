import React, { useState } from 'react';
import './Taskform.css';

export default function Taskform({ addTask }) {
  const [task, setTask] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('General');

  const handlesubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    addTask({ text: task.trim(), priority, category, completed: false });
    setTask('');
    setPriority('Medium');
    setCategory('General');
  };

  return (
    <div id="inp">
      <form className="task-form" onSubmit={handlesubmit}>
        <div className="top-row">
          <input
            type="text"
            placeholder="Enter the task"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            required
          />
          <button type="submit">Add Task</button>
        </div>

        <div className="select-row">
          <select value={priority} onChange={(e) => setPriority(e.target.value)}>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="General">General</option>
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
          </select>
        </div>
      </form>
    </div>
  );
}
