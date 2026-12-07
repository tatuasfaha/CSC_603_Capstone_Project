import React from "react";

function Navbar() {
    return (
        <nav className="navbar" aria-label="Main Navigation">
            <div className="navbar-content">
                <a href="#home" className="navbar-logo">
                    <span className="logo-icon" aria-hidden="true">+</span>
                    AI Advice 
                </a>

                <div className="navbar-links">
                    <a href="#home">Home</a>
                    <a href="#chatbot">Chatbot</a>
                    <a href="#about">About Us</a>
                    </div>

                </div>
            </nav>
        );
}

export default Navbar;