import React from "react";
import "./About.css";
import aboutImg from "../assets/tasktech.png"; // your logo
import earthImg from "../assets/earth.png";



export default function About() {
  return (
    <section className="about">

      {/* HOLOGRAM GRID LAYER */}
      <div className="about-holo-lines"></div>

      {/* LEFT IMAGE */}
      <div className="about-left">
        <img src={aboutImg} alt="TaskTech About" className="about-img" />
      </div>

      {/* RIGHT CONTENT */}
      <div className="about-right">
        <h2 className="about-title">
          About <span>TaskTech</span>
        </h2>

        <p className="about-text">
          TaskTech is your all-in-one productivity platform built to help you 
          stay organized, focused, and efficient. Whether you're managing daily 
          routines, planning work tasks, or tracking personal goals, TaskTech 
          gives you the tools to stay on top of everything with ease.
        </p>

        <p className="about-text">
          Our mission is simple:  
          <strong> Make productivity effortless, smart, and enjoyable. </strong>
        </p>

        <button className="about-btn">Learn More</button>
      </div>

    </section>
  );
}
