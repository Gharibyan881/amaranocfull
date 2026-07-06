import { useState, useRef } from "react";

export default function MessageInput({ onSend }) {
  const [text, setText] = useState("");

  const mediaRecorder = useRef(null);
  const chunks = useRef([]);

  const handleSend = () => {
    if (!text.trim()) return;

    onSend({
      type: "text",
      name: "Samvel",
      text,
    });

    setText("");
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      mediaRecorder.current = new MediaRecorder(stream);
      chunks.current = [];

      mediaRecorder.current.ondataavailable = (e) => {
        chunks.current.push(e.data);
      };

      mediaRecorder.current.onstop = () => {
        const blob = new Blob(chunks.current, {
          type: "audio/webm",
        });

        const url = URL.createObjectURL(blob);

        onSend({
          type: "audio",
          name: "Samvel",
          url,
        });

        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.current.start();
    } catch (err) {
      alert("Թույլ տուր օգտագործել microphone-ը");
    }
  };

  const stopRecording = () => {
    mediaRecorder.current?.stop();
  };

  return (
    <div className="p-4 border-t bg-[#0f172a] flex items-center gap-3">

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
        placeholder="Type a message..."
        className="flex-1 bg-[#1e293b] text-white rounded-full px-4 py-3 outline-none"
      />

      <button
        onMouseDown={startRecording}
        onMouseUp={stopRecording}
        onTouchStart={startRecording}
        onTouchEnd={stopRecording}
        className="w-12 h-12 rounded-full bg-red-500 text-white text-xl"
      >
        🎤
      </button>

      <button
        onClick={handleSend}
        className="w-12 h-12 rounded-full bg-blue-600 text-white text-xl"
      >
        ➤
      </button>

    </div>
  );
}