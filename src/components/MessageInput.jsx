import { useState } from "react";
import { FaPaperPlane } from "react-icons/fa";
import VoiceRecorder from "./VoiceRecorder";

export default function MessageInput({
  selectedUser,
  sendMessage,
}) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!selectedUser) return;
    if (!text.trim()) return;

    sendMessage(selectedUser, text.trim());
    setText("");
  };

  return (
    <div className="bg-white border-t p-4 flex items-center gap-3">

      <VoiceRecorder />

      <input
        type="text"
        placeholder="Գրեք հաղորդագրություն..."
        value={text}
        autoFocus
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            handleSend();
          }
        }}
        className="flex-1 border rounded-full px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        onClick={handleSend}
        disabled={!text.trim()}
        className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
      >
        <FaPaperPlane />
      </button>

    </div>
  );
}