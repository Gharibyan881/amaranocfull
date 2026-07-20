import { FaTrash } from "react-icons/fa";

export default function Message({
  message,
  currentUser,
  deleteMessage,
}) {
  const mine = message.senderId === currentUser?.uid;

  return (
    <div
      className={`flex ${
        mine ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`relative max-w-[75%] rounded-2xl px-4 py-3 shadow
        ${
          mine
            ? "bg-blue-500 text-white rounded-br-sm"
            : "bg-white text-gray-800 rounded-bl-sm"
        }`}
      >
        {message.type === "voice" ? (
          <audio
            controls
            src={message.audio}
            className="w-56"
          />
        ) : (
          <p className="break-words">
            {message.text}
          </p>
        )}

        <div
          className={`mt-2 flex items-center justify-between text-xs ${
            mine ? "text-blue-100" : "text-gray-500"
          }`}
        >
          <span>{message.time}</span>

          {mine && (
            <button
              onClick={() => deleteMessage(message.id)}
              className="ml-3 hover:text-red-500 transition"
            >
              <FaTrash />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}