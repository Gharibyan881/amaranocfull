export default function Message({ message, currentUser }) {
  const isMe = message.senderId === currentUser?.uid;

  return (
    <div className={`flex mb-2 ${isMe ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-sm px-4 py-2 rounded-2xl shadow-lg ${
          isMe
            ? "bg-blue-500 text-white rounded-br-sm"
            : "bg-white text-black rounded-bl-sm"
        }`}
      >
        {message.text && (
          <p className="break-words">{message.text}</p>
        )}

        {message.audio && (
          <audio controls className="mt-2 w-full">
            <source src={message.audio} type="audio/webm" />
          </audio>
        )}

        <div className="text-[10px] mt-2 opacity-70 text-right">
          {message.time || ""}
        </div>
      </div>
    </div>
  );
}