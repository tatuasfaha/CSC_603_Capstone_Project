import React from "react";

function Introduction() {
  return (
    <section className="intro-section" id="home">

      <p className="intro-label">
        HEALTH INFORMATION MADE SIMPLE
      </p>

      <h1>
        Understanding common symptoms starts here.
      </h1>

      <p className="intro-description">
        Explore common illnesses, self-care information,
        and medical references through an AI-assisted
        educational conversation.
      </p>

      <div className="intro-features">
        <span>✓ Source-based information</span>
        <span>✓ Safety-focused design</span>
        <span>✓ Conversational AI</span>
      </div>

      <a href="#chatbot" className="start-chat-button">
        Explore the Chatbot
      </a>

    </section>
  );
}

export default Introduction;