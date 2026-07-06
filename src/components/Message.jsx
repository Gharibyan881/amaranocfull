export default function Message({ msg, onDelete }) {
  return (
    <div className="flex justify-start mb-2 px-6 group">

      <div className="bg-blue-500 text-white px-4 py-2 rounded-2xl max-w-[70%] relative">

        {/* NAME */}
        <div className="text-sm font-bold mb-1">
          {msg.name || "User"}
        </div>

        {/* CONTENT */}
        {msg.type === "text" ? (
          <div>{msg.text}</div>
        ) : msg.url ? (
          <audio controls src={msg.url} />
        ) : (
          <div className="text-sm text-red-200">
            🎧 Audio unavailable
          </div>
        )}

        {/* TIME */}
        <div className="text-xs text-blue-200 text-right mt-1">
          {msg.time}
        </div>

        {/* DELETE */}
        {onDelete && (
          <button
            onClick={() => onDelete(msg.id)}
            className="absolute -right-3 -top-3 bg-red-600 text-white text-xs w-6 h-6 rounded-full opacity-0 group-hover:opacity-100 transition"
          >
            ❌
          </button>
        )}

      </div>
    </div>
  );
}