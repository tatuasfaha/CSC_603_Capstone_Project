import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import Navbar from "./components/navbar.jsx";
import Introduction from "./components/introduction.jsx";
import About from "./components/about.jsx";
import Footer from "./components/footer.jsx";
import "./style.css";

const welcome = {
  role: "assistant",
  text: "Welcome! Use a fictional adult scenario about colds, flu, allergies, or minor cuts and scrapes."
};

const suggestions = [
  [
    "Cold & Flu",
    "A fictional adult has a mild runny nose for two days. What can help with a cold?"
  ],
  [
    "Allergies",
    "A fictional adult has itchy eyes after pollen exposure. What might help?"
  ],
  [
    "Minor Cuts",
    "How should an adult care for a small clean scrape after bleeding has stopped?"
  ],
  [
    "Sore Throat",
    "What information would help explain a mild sore throat?"
  ]
];

function App() {
  const [messages, setMessages] = useState([welcome]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("connecting");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);
  const full = messages.length >= 21;

  useEffect(() => {
    fetch("/api/health")
      .then(response => {
        if (!response.ok) throw new Error();
        return response.json();
      })
      .then(data => setMode(data.mode))
      .catch(() => {
        setMode("offline");
        setError(
          "Cannot reach the server. Start it and refresh this page."
        );
      });
  }, []);

  useEffect(() => {
    const container = messagesEndRef.current?.parentElement;
    if (container) {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto" : "smooth"
      });
    }
  }, [messages, busy]);

  function handleNewChat() {
    setMessages([welcome]);
    setInput("");
    setError("");
  }

  async function handleSend(event) {
    event.preventDefault();

    if (!input.trim() || !consent || busy || full) return;

    const previous = messages;
    const text = input.trim();
    const next = [...messages, { role: "user", text }];

    setMessages(next);
    setInput("");
    setBusy(true);
    setError("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(60000),
        body: JSON.stringify({
          fictional_only: consent,

          // The greeting is UI text.
          // The API history must start with a user turn.
          messages: next.slice(1).map(message => ({
            role: message.role,
            content: message.text
          }))
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed.");
      }

      setMessages([...next, {
        role: "assistant",
        text: [data.answer, data.follow_up]
          .filter(Boolean)
          .join("\n\n"),
        sources: data.sources,
        urgency: data.urgency,
        route: data.route,
        disclaimer: data.disclaimer
      }]);
    } catch (error) {
      setMessages(previous);
      setInput(text);

      setError(
        error.name === "TimeoutError"
          ? "Request timed out. Please try again."
          : error.message
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
    <Navbar />
    <Introduction />

    <div className="app" id="chatbot">
      <header className="header">
        <h1>AI Advice Nurse</h1>
        <p>Your educational health information assistant</p>
      </header>

      <main className="chat-container">
        <div className="disclaimer">
          Educational prototype only. Not a medical diagnosis.
          For emergencies, call your local emergency number
          (911 in the United States).
        </div>

        <p className="status" role="status">
          {mode === "live"
            ? "Live AI with reference retrieval"
            : mode === "demo"
              ? "Offline demo — fixed reference summaries, not AI responses"
              : mode === "offline"
                ? "Server unavailable"
                : "Connecting…"}
        </p>

        <div className="chat-toolbar">
          <h2>Conversation</h2>

          <button
            className="new-chat-button"
            onClick={handleNewChat}
            disabled={busy}
          >
            + New Chat
          </button>
        </div>

        <div
          className="messages"
          role="log"
          aria-label="Conversation"
          aria-live="polite"
        >
          {messages.map((message, index) => (
            <div
              key={index}
              className={`message ${message.role} ${message.urgency || ""}`}
            >
              <div className="message-text">{message.text}</div>

              {!!message.sources?.length && (
                <div className="message-sources">
                  <h3>References</h3>

                  <ul>
                    {message.sources.map(source => (
                      <li key={source.id}>
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {source.id}: {source.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {message.disclaimer && (
                <p className="reply-disclaimer">
                  {message.disclaimer}
                </p>
              )}
            </div>
          ))}

          {busy && <p role="status">Preparing a response…</p>}

          <div ref={messagesEndRef} />
        </div>

        {messages.length === 1 && (
          <div className="suggestions">
            <p>Try a fictional example:</p>

            <div className="suggestion-buttons">
              {suggestions.map(([label, prompt]) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setInput(prompt)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        <label className="consent">
          <input
            type="checkbox"
            checked={consent}
            disabled={busy}
            onChange={event => setConsent(event.target.checked)}
          />
          I will use fictional examples without personal information.
        </label>

        <p className="privacy">
          Chats stay in this tab's memory. In live mode, messages are
          sent to OpenAI; provider data-retention policies apply.
          Do not enter patient information.
        </p>

        {error && <p className="error" role="alert">{error}</p>}

        {full && (
          <p>Conversation limit reached. Start a new chat.</p>
        )}

        <form className="input-area" onSubmit={handleSend}>
          <input
            type="text"
            aria-label="Describe a fictional scenario"
            maxLength={2000}
            placeholder="Describe a fictional scenario…"
            value={input}
            onChange={event => setInput(event.target.value)}
            disabled={busy || full}
          />

          <button
            type="submit"
            disabled={
              !consent ||
              !input.trim() ||
              busy ||
              full ||
              !["demo", "live"].includes(mode)
            }
          >
            Send
          </button>
        </form>
      </main>
    </div>

    <About />
    <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);