import { FaPhoneSlash, FaMicrophone, FaVolumeUp } from "react-icons/fa";

export default function Call({
  selectedUser,
  endCall,
}) {
  if (!selectedUser) return null;

  return (
    <div className="fixed inset-0 bg-black/80 z-[9999] flex items-center justify-center">

      <div className="bg-white w-[420px] rounded-3xl p-8 text-center shadow-2xl">

        <img
          src={selectedUser.photoURL}
          alt=""
          className="w-36 h-36 rounded-full mx-auto border-4 border-green-500"
        />

        <h2 className="text-3xl font-bold mt-6">
          {selectedUser.displayName}
        </h2>

        <p className="text-gray-500 mt-2">
          📞 Calling...
        </p>

        <div className="flex justify-center gap-6 mt-10">

          <button
            className="w-14 h-14 rounded-full bg-blue-500 text-white flex items-center justify-center"
          >
            <FaMicrophone />
          </button>

          <button
            className="w-14 h-14 rounded-full bg-green-500 text-white flex items-center justify-center"
          >
            <FaVolumeUp />
          </button>

          <button
            onClick={endCall}
            className="w-16 h-16 rounded-full bg-red-600 text-white flex items-center justify-center hover:bg-red-700"
          >
            <FaPhoneSlash />
          </button>

        </div>

      </div>

    </div>
  );
}