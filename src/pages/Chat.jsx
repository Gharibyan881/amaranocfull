import React, { useEffect, useRef, useState } from "react";
import Sidebar from "../components/Sidebar";

export default function Chat() {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("chat_messages");
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  useEffect(() => {
    localStorage.setItem("chat_messages", JSON.stringify(messages));
  }, [messages]);

  const sendMessage = () => {
    if (!text.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        type: "text",
        text,
        time: new Date().toLocaleTimeString(),
      },
    ]);

    setText("");
  };

  const deleteMessage = (id) => {
    setMessages((prev) => prev.filter((m) => m.id !== id));
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (e) => {
        audioChunksRef.current.push(e.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        });

        const url = URL.createObjectURL(blob);

        setMessages((prev) => [
          ...prev,
          {
            id: Date.now(),
            type: "audio",
            audioUrl: url,
            time: new Date().toLocaleTimeString(),
          },
        ]);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch {
      alert("Microphone access denied");
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setIsRecording(false);
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />

      <div style={styles.container}>
        <div style={styles.header}>
          <h3>💬 React Chat</h3>

          <div style={styles.actions}>
            <button style={styles.callBtn}>📞</button>
            <button style={styles.videoBtn}>📹</button>
          </div>
        </div>

        <div style={styles.chatBox}>
          {messages.map((msg) => (
            <div key={msg.id} style={styles.message}>
              <div style={styles.msgTop}>
                <span>{msg.time}</span>

                <button
                  style={styles.deleteBtn}
                  onClick={() => deleteMessage(msg.id)}
                >
                  ✖
                </button>
              </div>

              {msg.type === "text" ? (
                <div>{msg.text}</div>
              ) : (
                <audio controls src={msg.audioUrl}></audio>
              )}
            </div>
          ))}
        </div>

        <div style={styles.inputBox}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write message..."
            style={styles.input}
          />

          <button onClick={sendMessage} style={styles.sendBtn}>
            ➤
          </button>

          {!isRecording ? (
            <button onClick={startRecording} style={styles.micBtn}>
              🎤
            </button>
          ) : (
            <button onClick={stopRecording} style={styles.stopBtn}>
              ⏹
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    borderLeft: "1px solid #ddd",
  },

  header: {
    padding: "15px",
    background: "#4f46e5",
    color: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  actions: {
    display: "flex",
    gap: "10px",
  },

  callBtn: {
    border: "none",
    background: "#fff",
    padding: "8px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  videoBtn: {
    border: "none",
    background: "#fff",
    padding: "8px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  chatBox: {
    flex: 1,
    overflowY: "auto",
    padding: "15px",
    background: "#f5f5f5",
  },

  message: {
    background: "#fff",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
  },

  msgTop: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "5px",
    fontSize: "12px",
  },

  deleteBtn: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    color: "red",
  },

  inputBox: {
    display: "flex",
    padding: "10px",
    gap: "10px",
    borderTop: "1px solid #ddd",
  },

  input: {
    flex: 1,
    padding: "10px",
  },

  sendBtn: {
    padding: "10px",
  },

  micBtn: {
    padding: "10px",
    background: "green",
    color: "#fff",
  },

  stopBtn: {
    padding: "10px",
    background: "red",
    color: "#fff",
  },
};