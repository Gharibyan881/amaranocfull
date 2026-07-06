import { useState, useEffect, useRef } from "react";

export default function Chat() {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("messages");
    return saved ? JSON.parse(saved) : [];
  });

  const [email, setEmail] = useState("");
  const [text, setText] = useState("");

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(messages));
  }, [messages]);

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
      type: "text",
      name: getNameFromEmail(email),
      text,
    };

    setMessages((prev) => [...prev, newMsg]);
    setText("");
  };

  const deleteMessage = (id) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      chunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: "audio/webm" });
        const url = URL.createObjectURL(blob);

        stream.getTracks().forEach((track) => track.stop());

        const newMsg = {
          id: crypto.randomUUID(),
          type: "audio",
          name: getNameFromEmail(email),
          url,
        };

        setMessages((prev) => [...prev, newMsg]);
      };

      mediaRecorder.start();
    } catch (err) {
      console.error("Mic error:", err);
      alert("Microphone access denied ❌");
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div
      style={{
        maxWidth: 420,
        margin: "20px auto",
        fontFamily: "Arial",
        border: "1px solid #ddd",
        borderRadius: 12,
        padding: 12,
        background: "#fff",
      }}
    >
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

      {/* ACTIONS */}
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
          }}
        >
          📹 Video
        </button>

        <button
          style={{
            flex: 1,
            padding: 10,
            background: "#4caf50",
            color: "white",
            border: "none",
            borderRadius: 8,
          }}
        >
          📞 Call
        </button>

        <button
          onMouseDown={startRecording}
          onMouseUp={stopRecording}
          onTouchStart={startRecording}
          onTouchEnd={stopRecording}
          style={{
            width: 60,
            background: "#e53935",
            color: "white",
            border: "none",
            borderRadius: 8,
            fontSize: 18,
          }}
        >
          🎙️
        </button>
      </div>

      {/* MESSAGES */}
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
              alignItems: "center",
              gap: 8,
              background: msg.type === "audio" ? "#fff3e0" : "#e8f1ff",
              padding: 8,
              marginBottom: 6,
              borderRadius: 8,
            }}
          >
            {/* CONTENT */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <b>{msg.name}:</b>{" "}
              {msg.type === "text" ? (
                msg.text
              ) : (
                <audio controls src={msg.url} style={{ width: "100%" }} />
              )}
            </div>

            {/* DELETE */}
            <button
              onClick={() => deleteMessage(msg.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                borderRadius: 6,
                padding: "4px 8px",
                flexShrink: 0,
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
          }}
        >
          ➤
        </button>
      </div>
    </div>
  );
}