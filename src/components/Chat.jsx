import { useState, useEffect } from "react";

export default function Chat() {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("messages");
    return saved ? JSON.parse(saved) : [];
  });

  const [email, setEmail] = useState("");
  const [text, setText] = useState("");

  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(messages));
  }, [messages]);

  // 📌 email -> name
  const getNameFromEmail = (email) => {
    const raw = email.split("@")[0];
    const clean = raw.replace(/[0-9]/g, "");
    const first = clean.split(/[._-]/)[0];

    return first.charAt(0).toUpperCase() + first.slice(1);
  };

  const sendMessage = () => {
    if (!text.trim() || !email.trim()) return;

    const newMsg = {
      id: Date.now(),
      name: getNameFromEmail(email),
      text,
    };

    setMessages([...messages, newMsg]);
    setText("");
  };

  const deleteMessage = (id) => {
    setMessages(messages.filter((msg) => msg.id !== id));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div style={{ maxWidth: 420, margin: "20px auto", fontFamily: "Arial" }}>

      {/* EMAIL DISPLAY */}
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="կամ գրիր email..."
        style={{
          width: "100%",
          padding: 10,
          marginBottom: 10,
          borderRadius: 8,
          border: "1px solid #ccc",
        }}
      />

      {/* CHAT */}
      <div
        style={{
          height: 350,
          overflowY: "auto",
          padding: 10,
          border: "1px solid #ccc",
          borderRadius: 8,
          marginBottom: 10,
          background: "#f9f9f9",
        }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              background: "#e8f1ff",
              padding: 8,
              marginBottom: 6,
              borderRadius: 8,
            }}
          >
            <span>
              <b>{msg.name}:</b> {msg.text}
            </span>

            <button
              onClick={() => deleteMessage(msg.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                borderRadius: 6,
              }}
            >
              ❌
            </button>
          </div>
        ))}
      </div>

      {/* INPUT */}
      <div style={{ display: "flex", gap: 5 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Գրիր հաղորդագրություն..."
          style={{
            flex: 1,
            padding: 10,
            borderRadius: 8,
            border: "1px solid #ccc",
          }}
        />

        <button
          onClick={sendMessage}
          style={{
            padding: "10px 14px",
            background: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: 8,
          }}
        >
          Ուղարկել
        </button>
      </div>
    </div>
  );
}