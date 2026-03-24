import React, { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const recognitionRef = useRef(null);
  const inputRef = useRef(null);
  const chatEndRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.lang = "en-US";

      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setMessage(transcript);
        sendMessage(transcript);
      };
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const speak = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    window.speechSynthesis.speak(utterance);
  };

  const startListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.start();
    } else {
      alert("Speech recognition not supported in this browser.");
    }
  };

  const sendMessage = async (voiceText) => {
    const currentMessage = voiceText || message;
    if (!currentMessage.trim()) return;

    setMessage("");

    const lower = currentMessage.toLowerCase();

    // Handle open command silently
    if (lower.startsWith("open ")) {
      const site = lower.replace("open ", "").trim();
      const url = site.includes("http")
        ? site
        : `https://www.${site.replace(/\s+/g, "")}.com`;
      window.open(url, "_blank");
      return;
    }

    const userMsg = { role: "user", text: currentMessage };
    setChat((prev) => [...prev, userMsg]);

    try {
      const res = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: currentMessage }),
      });

      const data = await res.json();

      const aiMsg = { role: "ai", text: data.reply };
      setChat((prev) => [...prev, aiMsg]);

      speak(data.reply);
    } catch (error) {
      console.error("Backend error:", error);
      const errorMsg = "Server error.";
      setChat((prev) => [...prev, { role: "ai", text: errorMsg }]);
      speak(errorMsg);
    }
  };

  return (
    <div className="app">
      <video autoPlay muted loop className="bg-video">
        <source src="/galaxy-moewalls-com.mp4" type="video/mp4" />
      </video>

      <div className="chat-wrapper">
        <div className="chat-box">
          {chat.map((msg, i) => (
            <div key={i} className={`message ${msg.role}`}>
              {msg.text}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        <div className="input-section">
          <input
            ref={inputRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") sendMessage();
            }}
          />
          <button onClick={() => sendMessage()}>Send</button>
          <button onClick={startListening}>🎤</button>
        </div>
      </div>
    </div>
  );
}

export default App;
