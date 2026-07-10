import { useRef, useState } from "react";
import { FaMicrophone, FaStop } from "react-icons/fa";

export default function VoiceRecorder({ onVoiceRecorded }) {
  const [recording, setRecording] = useState(false);

  const recorderRef = useRef(null);
  const chunksRef = useRef([]);
  const streamRef = useRef(null);

  const startRecording = async () => {
    if (recording) return;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      streamRef.current = stream;

      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;

      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: "audio/webm",
        });

        if (typeof onVoiceRecorded === "function") {
          onVoiceRecorded(blob);
        }

        if (streamRef.current) {
          streamRef.current
            .getTracks()
            .forEach((track) => track.stop());
        }

        chunksRef.current = [];
        recorderRef.current = null;
        streamRef.current = null;
        setRecording(false);
      };

      recorder.start();
      setRecording(true);
    } catch (err) {
      console.error("Recording error:", err);
      alert("Microphone access denied");
    }
  };

  const stopRecording = () => {
    if (
      recorderRef.current &&
      recording &&
      recorderRef.current.state !== "inactive"
    ) {
      recorderRef.current.stop();
    }
  };

  return (
    <button
      onClick={recording ? stopRecording : startRecording}
      className={`w-12 h-12 rounded-full text-white flex items-center justify-center transition ${
        recording
          ? "bg-red-500 hover:bg-red-600"
          : "bg-green-500 hover:bg-green-600"
      }`}
    >
      {recording ? <FaStop size={18} /> : <FaMicrophone size={18} />}
    </button>
  );
}