import { useState } from "react";
import { FaPaperPlane, FaPaperclip, FaSmile } from "react-icons/fa";
import VoiceRecorder from "./VoiceRecorder";

export default function MessageInput({
  selectedUser,
  sendMessage,
  sendVoice,
}) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;

    sendMessage(selectedUser, text);
    setText("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="border-t bg-white p-3">

      <div className="flex items-center gap-3">

        {/* Emoji */}
        <button className="text-2xl text-gray-500 hover:text-yellow-500">
          <FaSmile />
        </button>

        {/* File */}
        <label className="cursor-pointer text-xl text-gray-500 hover:text-blue-500">
          <FaPaperclip />
          <input
            type="file"
            className="hidden"
          />
        </label>

        {/* Message */}
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Գրիր հաղորդագրություն..."
          className="flex-1 rounded-full border px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Voice */}
        <VoiceRecorder
          selectedUser={selectedUser}
          sendVoice={sendVoice}
        />

        {/* Send */}
        <button
          onClick={handleSend}
          className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition"
        >
          <FaPaperPlane />
        </button>

      </div>

    </div>
  );
}