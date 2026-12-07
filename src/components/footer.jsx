import React from "react";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-brand">
          <h2>✚ AI Advice Nurse</h2>

          <p>Your educational health information assistant.</p>

          <p>CSC 603 — Capstone Project</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#chatbot">Chatbot</a>
          <a href="#about">About Us</a>
        </div>

        <div className="footer-links">
          <h3>Medical Resources</h3>

          <a
            href="https://medlineplus.gov/"
            target="_blank"
            rel="noopener noreferrer"
          >
            MedlinePlus
          </a>

          <a
            href="https://www.cdc.gov/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CDC
          </a>

          <a
            href="https://www.mayoclinic.org/first-aid"
            target="_blank"
            rel="noopener noreferrer"
          >
            Mayo Clinic First Aid
          </a>
        </div>

      </div>

      <div className="footer-bottom">

        <p>
          Educational prototype only. Not intended for
          clinical use or a substitute for professional
          medical care.
        </p>

        <p>
          © {new Date().getFullYear()} AI Advice Nurse |
          CSC 603 Capstone Team
        </p>

      </div>

    </footer>
  );
}

export default Footer;