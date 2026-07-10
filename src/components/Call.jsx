import { useEffect, useState } from "react";
import {
  FaPhoneSlash,
  FaMicrophone,
  FaMicrophoneSlash,
} from "react-icons/fa";

export default function Call({ selectedUser, endCall }) {
  const [micOn, setMicOn] = useState(true);
  const [seconds, setSeconds] = useState(0);

  if (!selectedUser) return null;

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (time) => {
    const min = String(Math.floor(time / 60)).padStart(2, "0");
    const sec = String(time % 60).padStart(2, "0");
    return `${min}:${sec}`;
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-white w-[420px] rounded-3xl shadow-2xl p-8 text-center">

        <img
          src={
            selectedUser.photoURL ||
            "https://ui-avatars.com/api/?name=User"
          }
          alt={selectedUser.displayName}
          className="w-28 h-28 rounded-full object-cover mx-auto border-4 border-blue-500"
        />

        <h2 className="text-2xl font-bold mt-5">
          {selectedUser.displayName}
        </h2>

        <p className="text-gray-500 mt-2">
          📞 Calling...
        </p>

        <p className="text-xl font-semibold mt-3">
          {formatTime(seconds)}
        </p>

        <div className="flex justify-center gap-6 mt-8">

          <button
            onClick={() => setMicOn(!micOn)}
            className={`w-14 h-14 rounded-full flex items-center justify-center text-xl transition ${
              micOn
                ? "bg-gray-200 hover:bg-gray-300"
                : "bg-yellow-400 hover:bg-yellow-500"
            }`}
          >
            {micOn ? <FaMicrophone /> : <FaMicrophoneSlash />}
          </button>

          <button
            onClick={endCall}
            className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center text-xl transition"
          >
            <FaPhoneSlash />
          </button>

        </div>

      </div>
    </div>
  );
}