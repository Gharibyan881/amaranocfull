import { FaPhone, FaVideo } from "react-icons/fa";
import Message from "./Message";
import MessageInput from "./MessageInput";

export default function ChatWindow({
  selectedUser,
  messages = [],
  currentUser,
  sendMessage,
  startCall,
  startVideoCall,
}) {
  if (!selectedUser) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-100">
        <h2 className="text-2xl font-semibold text-gray-500">
          Ընտրիր օգտատիրոջը
        </h2>
      </div>
    );
  }

  const chatMessages = messages.filter(
    (msg) =>
      (msg.senderId === currentUser?.uid &&
        msg.receiverId === selectedUser?.uid) ||
      (msg.senderId === selectedUser?.uid &&
        msg.receiverId === currentUser?.uid)
  );

  return (
    <div className="flex flex-col flex-1 h-screen bg-gray-100">

      {/* Header */}
      <div className="h-20 bg-white border-b flex items-center justify-between px-6 shadow-sm">

        <div className="flex items-center gap-4">
          <img
            src={
              selectedUser.photoURL ||
              "https://ui-avatars.com/api/?name=User"
            }
            alt={selectedUser.displayName}
            className="w-12 h-12 rounded-full object-cover"
          />

          <div>
            <h2 className="font-bold text-lg">
              {selectedUser.displayName}
            </h2>

            <p className="text-green-500 text-sm">
              🟢 Online
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={() => startCall(selectedUser)}
            className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center hover:bg-green-600 transition"
          >
            <FaPhone />
          </button>

          <button
            onClick={() => startVideoCall(selectedUser)}
            className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center hover:bg-blue-600 transition"
          >
            <FaVideo />
          </button>
        </div>

      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-5 space-y-3">
        {chatMessages.length > 0 ? (
          chatMessages.map((msg) => (
            <Message
              key={msg.id}
              message={msg}
              currentUser={currentUser}
            />
          ))
        ) : (
          <div className="text-center text-gray-500 mt-10">
            Դեռ հաղորդագրություններ չկան
          </div>
        )}
      </div>

      {/* Input */}
      <MessageInput
        selectedUser={selectedUser}
        sendMessage={sendMessage}
      />
    </div>
  );
}