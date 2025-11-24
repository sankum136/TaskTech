import React, { useEffect, useState } from 'react';
import Progresstracker from './components/Progresstracker';
import Taskform from './components/Taskform';
import TaskList from './components/TaskList';
import Navbar from './components/Navbar';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FeatureSection from './components/Feature';
import Contact from './components/Contact';
import About from './components/About';
import Footer from './components/Footer';
import "./App.css";
import DateTime from './components/DateTime';


export default function App() {
  const [tasks, setTasks] = useState([]);
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks]);
  
  const addTask = (task) => {
    // Add new task to the list
    setTasks([...tasks, task]);
  };

  const updateTask = (updatedTask, index) => {
    setTasks((prev) => {
      const newTasks = [...prev];
      newTasks[index] = updatedTask;
      return newTasks;
    });
  };

  const deleteTask = (index) => {
    setTasks((prev) => prev.filter((_, i) => i !== index));
  };

  const clearTasks = () => {
    setTasks([]);
  }

  return (
    <Router>
      <Navbar />
      
      <Routes>
      <Route
  path="/"
  element={
    <>
      <div className="dashboard-layout">

        {/* LEFT SIDE → Progress Tracker */}
        <div className="dashboard-left">
          <DateTime/>
          <Progresstracker tasks={tasks} />

          {tasks.length > 0 && (
            <button className="clear-btn" onClick={clearTasks}>
              Clear All Tasks
            </button>
          )}
        </div>

        {/* RIGHT SIDE → Task Form + Task List */}
        <div className="dashboard-right">
          <Taskform addTask={addTask} />
          <TaskList
            tasks={tasks}
            updateTask={updateTask}
            deleteTask={deleteTask}
          />
        </div>

      </div>

      {/* Your Other Sections */}
      <About />
      <FeatureSection />
      <Contact />
      <Footer />
    </>
  }
/>

      </Routes>
    </Router>
  );
}
