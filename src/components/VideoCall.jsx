import { useRef, useState } from "react";
import {
  FaPhoneSlash,
  FaMicrophone,
  FaMicrophoneSlash,
  FaVideo,
  FaVideoSlash,
} from "react-icons/fa";

export default function VideoCall({
  selectedUser,
  endVideoCall,
}) {
  const myVideo = useRef(null);
  const userVideo = useRef(null);

  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);

  if (!selectedUser) return null;

  return (
    <div className="fixed inset-0 bg-gray-900 z-50">

      <div className="relative w-full h-full">

        {/* User Video */}
        <video
          ref={userVideo}
          autoPlay
          playsInline
          className="w-full h-full object-cover"
        />

        {/* My Video */}
        <video
          ref={myVideo}
          autoPlay
          muted
          playsInline
          className="absolute bottom-6 right-6 w-64 h-40 rounded-xl border-4 border-white bg-black object-cover"
        />

        {/* User */}
        <div className="absolute top-5 left-5 bg-black/60 text-white px-4 py-2 rounded-lg">
          {selectedUser.displayName || "User"}
        </div>

        {/* Buttons */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-6">

          <button
            onClick={() => setMicOn(!micOn)}
            className="w-14 h-14 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition"
          >
            {micOn ? <FaMicrophone /> : <FaMicrophoneSlash />}
          </button>

          <button
            onClick={() => setCameraOn(!cameraOn)}
            className="w-14 h-14 rounded-full bg-white flex items-center justify-center hover:bg-gray-200 transition"
          >
            {cameraOn ? <FaVideo /> : <FaVideoSlash />}
          </button>

          <button
            onClick={endVideoCall}
            className="w-16 h-16 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition"
          >
            <FaPhoneSlash />
          </button>

        </div>

      </div>

    </div>
  );
}