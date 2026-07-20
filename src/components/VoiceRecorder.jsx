import { useRef, useState } from "react";
import { FaMicrophone, FaStop } from "react-icons/fa";

export default function VoiceRecorder({
  selectedUser,
  sendVoice,
}) {
  const recorderRef = useRef(null);
  const chunksRef = useRef([]);

  const [recording, setRecording] = useState(false);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });

      const recorder = new MediaRecorder(stream);

      recorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      recorder.onstop = async () => {
        const blob = new Blob(chunksRef.current, {
          type: "audio/webm",
        });

        if (sendVoice) {
          await sendVoice(selectedUser, blob);
        }

        stream.getTracks().forEach((track) => track.stop());

        setRecording(false);
      };

      recorder.start();
      setRecording(true);

    } catch (err) {
      console.log(err);
      alert("Microphone access denied");
    }
  };

  const stopRecording = () => {
    if (recorderRef.current) {
      recorderRef.current.stop();
    }
  };

  return (
    <>
      {!recording ? (
        <button
          onClick={startRecording}
          className="w-12 h-12 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition"
        >
          <FaMicrophone />
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="w-12 h-12 rounded-full bg-gray-800 text-white flex items-center justify-center animate-pulse"
        >
          <FaStop />
        </button>
      )}
    </>
  );
}