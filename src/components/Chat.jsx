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
    if (!email) return "User";

    const raw = email.split("@")[0];
    const clean = raw.replace(/[0-9]/g, "");
    const first = clean.split(/[._-]/)[0];

    return first ? first.charAt(0).toUpperCase() + first.slice(1) : "User";
  };

  const sendMessage = () => {
    if (!text.trim()) return;

    const newMsg = {
      id: crypto.randomUUID(),
      name: getNameFromEmail(email),
      text,
    };

    setMessages((prev) => [...prev, newMsg]);
    setText("");
  };

  const deleteMessage = (id) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div style={{ maxWidth: 420, margin: "20px auto", fontFamily: "Arial" }}>

      {/* EMAIL */}
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="գրիր email..."
        style={{
          width: "100%",
          padding: 10,
          marginBottom: 10,
          borderRadius: 8,
          border: "1px solid #ccc",
        }}
      />

      {/* CALL BUTTONS */}
      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
        <button
          onClick={() => window.open("/video-call", "_blank")}
          style={{
            flex: 1,
            padding: 10,
            background: "#ff7e42",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          📹 Video Call
        </button>

        <button
          onClick={() => alert("📞 Voice call demo (WebRTC պետք է)")}
          style={{
            flex: 1,
            padding: 10,
            background: "#4caf50",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          📞 Call
        </button>
      </div>

      {/* CHAT BOX */}
      <div
        style={{
          height: 300,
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
              alignItems: "center",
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
                cursor: "pointer",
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
          placeholder="գրիր հաղորդագրություն..."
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
            cursor: "pointer",
          }}
        >
          ➤
        </button>
      </div>
    </div>
  );
}