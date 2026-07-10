import { useRef, useState } from "react";
import {
  FaMicrophone,
  FaStop,
} from "react-icons/fa";

export default function VoiceRecorder({ onVoiceRecorded }) {
  const [recording, setRecording] = useState(false);

  const recorderRef = useRef(null);
  const streamRef = useRef(null);
  const chunksRef = useRef([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      streamRef.current = stream;

      const recorder = new MediaRecorder(stream);
      recorderRef.current = recorder;

      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, {
          type: "audio/webm",
        });

        if (onVoiceRecorded) {
          onVoiceRecorded(blob);
        }

        stream.getTracks().forEach((track) => track.stop());

        setRecording(false);
      };

      recorder.start();
      setRecording(true);
    } catch (err) {
      console.error(err);
      alert("Microphone access denied");
    }
  };

  const stopRecording = () => {
    if (recorderRef.current && recording) {
      recorderRef.current.stop();
    }
  };

  return recording ? (
    <button
      onClick={stopRecording}
      className="w-12 h-12 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center transition"
    >
      <FaStop />
    </button>
  ) : (
    <button
      onClick={startRecording}
      className="w-12 h-12 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center transition"
    >
      <FaMicrophone />
    </button>
  );
}