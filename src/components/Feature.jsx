import React from "react";
import "./Feature.css";
import { FaCheckCircle, FaClock, FaShieldAlt, FaLayerGroup } from "react-icons/fa";

export default function FeatureSection() {
  return (
    <section className="features">
      <h2 className="features-title">
        Why Choose <span>TaskTech?</span>
      </h2>
      <p className="features-subtitle">
        Manage your work efficiently with powerful, smart, and intuitive tools.
      </p>

      <div className="feature-grid">
        <div className="feature-card">
          <FaLayerGroup className="feature-icon" />
          <h3>Smart Task Management</h3>
          <p>Easily organize your work with categories, priority tags, and filters.</p>
        </div>

        <div className="feature-card">
          <FaClock className="feature-icon" />
          <h3>Track Progress</h3>
          <p>Monitor your task completion and productivity in real-time.</p>
        </div>

        <div className="feature-card">
          <FaShieldAlt className="feature-icon" />
          <h3>Secure & Reliable</h3>
          <p>Your data is protected with modern security & encrypted storage.</p>
        </div>

        <div className="feature-card">
          <FaCheckCircle className="feature-icon" />
          <h3>Easy To Use</h3>
          <p>A clean, simple interface designed for speed and productivity.</p>
        </div>
      </div>
    </section>
  );
}
