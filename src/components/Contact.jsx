import React from "react";
import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact">

      {/* Floating particles */}
      <div className="particle" style={{ top: "20%", left: "10%" }}></div>
      <div className="particle" style={{ top: "60%", left: "80%" }}></div>
      <div className="particle" style={{ top: "40%", left: "50%" }}></div>
      <div className="particle" style={{ top: "70%", left: "30%" }}></div>

      <h2 className="contact-title">
        Contact <span>TaskTech</span>
      </h2>

      <p className="contact-subtitle">
        Have questions? Need support? We’re here to help.
      </p>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" required></textarea>
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}
