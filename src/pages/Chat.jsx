import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("chat")) || [];
    setMessages(saved);
  }, []);

  const sendMessage = () => {
    if (!text.trim()) return;

    const newMsg = {
      id: Date.now(),
      text,
    };

    const updated = [...messages, newMsg];

    setMessages(updated);
    localStorage.setItem("chat", JSON.stringify(updated));
    setText("");
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "90px",
        right: "20px",
        width: "300px",
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
        overflow: "hidden",
        zIndex: 9999,
      }}
    >
      {/* HEADER */}
      <div style={{ background: "#ff7e42", color: "white", padding: "10px" }}>
        💬 Chat
      </div>

      {/* ACTION BUTTONS */}
      <div style={{ display: "flex", gap: 5, padding: 10 }}>
        <button onClick={() => navigate("/video-call")}>
          📹 Video Call
        </button>

        <button onClick={() => alert("Voice call coming soon")}>
          📞 Call
        </button>
      </div>

      {/* MESSAGES */}
      <div style={{ height: "250px", overflowY: "auto", padding: "10px" }}>
        {messages.map((msg) => (
          <div key={msg.id}>{msg.text}</div>
        ))}
      </div>

      {/* INPUT */}
      <div style={{ display: "flex" }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Գրիր..."
          style={{ flex: 1, padding: "10px" }}
        />
        <button onClick={sendMessage}>➤</button>
      </div>
    </div>
  );
}