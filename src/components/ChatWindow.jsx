import { useState, useEffect, useRef } from "react";
import Message from "./Message";
import MessageInput from "./MessageInput";

export default function ChatWindow({ user }) {
  const sendSound = useRef(new Audio("/send.mp3"));

  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("messages");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(messages));
  }, [messages]);

  const handleSend = (message) => {
    const newMessage = {
      id: crypto.randomUUID(),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      ...message,
    };

    setMessages((prev) => [...prev, newMessage]);

    const audio = sendSound.current;
    audio.currentTime = 0;
    audio.play().catch(() => {});
  };

  const deleteMessage = (id) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  };

  return (
    <div className="flex-1 flex flex-col bg-[#0b1220] text-white h-screen">

      {/* HEADER */}
      <div className="h-20 bg-[#0f172a] border-b border-blue-500 flex items-center justify-between px-6">

        <div className="flex items-center gap-3">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-12 h-12 rounded-full border-2 border-blue-500 object-cover"
          />

          <div>
            <h2 className="font-semibold text-lg">{user.name}</h2>

            <p className="text-blue-400 text-sm">
              {user.online ? "🟢 Online" : "⚪ Offline"}
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <button className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700">
            📞
          </button>

          <button className="w-12 h-12 rounded-full bg-gray-700 hover:bg-gray-600">
            📹
          </button>
        </div>
      </div>

      {/* MESSAGES */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.length === 0 ? (
          <div className="text-center text-gray-400 mt-20">
            Start chatting...
          </div>
        ) : (
          messages.map((msg) => (
            <Message
              key={msg.id}
              msg={msg}
              onDelete={deleteMessage}
            />
          ))
        )}
      </div>

      {/* INPUT */}
      <MessageInput onSend={handleSend} />
    </div>
  );
}