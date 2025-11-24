import React from 'react';
import './Tasklist.css';

export default function TaskList({ tasks = [], updateTask, deleteTask }) {
  if (!tasks.length) {
    return <p className="task-list__empty">No tasks yet.</p>;
  }

  const handleToggleCompleted = (index) => {
    if (!updateTask) return;
    const updatedTask = {
      ...tasks[index],
      completed: !tasks[index].completed,
    };
    updateTask(updatedTask, index);
  };

  const handleDelete = (index) => {
    if (!deleteTask) return;
    deleteTask(index);
  };

  return (
    <ul className="task-list">
      {tasks.map((task, index) => (
        <li
          key={index}
          className={`task-item ${task.completed ? 'task-item--completed' : ''}`}
        >
          <div className="task-content">
            <span className={`task-title ${task.completed ? 'completed-task' : ''}`}>
              {task.text}
            </span>
            <small className="task-meta">
              {task.priority} · {task.category}
            </small>
          </div>
          <div className="task-actions">
            <button
              className="task-btn task-btn--primary"
              onClick={() => handleToggleCompleted(index)}
            >
              {task.completed ? 'Undo' : 'Completed'}
            </button>
            <button
              className="task-btn task-btn--danger"
              onClick={() => handleDelete(index)}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
