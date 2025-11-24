import React from 'react'
import "./Footer.css";
import logo from "../assets/tasktech.png";

export default function Footer() {
  return (
    <footer className='footer'>
        <div className='footer-left'>
            <img src={logo} alt="techTask logo"  className='footer-logo'/>
            <h2 className='footer-title'>
                Task <span>Tech</span>
            </h2>
            <p className='footer-subtext'>
                Smart productivity made simple.
            </p>
        </div>

        <div className='footer-links'>
            <h3>Quick Links</h3>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#features">Features</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </div>

        <div className='footer-contact'>
            <h3>Contact</h3>
            <p>Email: support@tasktech.com</p>
            <p>Phone: +91 995857346</p>

        <div>
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-linkedin"></i></a>
            </div>
        </div>

        <div className="footer-bottom">
        © {new Date().getFullYear()} TaskTech — All Rights Reserved.
        </div>
    </footer>
  );
}
