import { FaPhone, FaVideo } from "react-icons/fa";
import Message from "./Message";
import MessageInput from "./MessageInput";

export default function ChatWindow({
  selectedUser,
  currentUser,
  messages = [],
  sendMessage,
  deleteMessage,
  startCall,
  startVideoCall,
}) {
  if (!selectedUser) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="text-7xl mb-4">💬</div>

          <h2 className="text-2xl font-bold text-gray-600">
            Ընտրիր օգտատիրոջը
          </h2>

          <p className="text-gray-400 mt-2">
            Սկսիր նոր զրույց
          </p>
        </div>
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
    <div className="flex flex-col flex-1 h-full bg-gray-100">

      {/* Header */}
      <div className="h-20 bg-white border-b px-5 flex items-center justify-between shadow-sm">

        <div className="flex items-center gap-3">

          <img
            src={selectedUser.photoURL}
            alt=""
            className="w-12 h-12 rounded-full object-cover"
          />

          <div>

            <h2 className="font-bold text-lg">
              {selectedUser.displayName}
            </h2>

            <p className="text-sm text-green-500">
              🟢 Online
            </p>

          </div>

        </div>

        <div className="flex items-center gap-3">

          <button
            onClick={() => startCall(selectedUser)}
            className="w-11 h-11 rounded-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center transition"
          >
            <FaPhone />
          </button>

          <button
            onClick={() => startVideoCall(selectedUser)}
            className="w-11 h-11 rounded-full bg-blue-500 hover:bg-blue-600 text-white flex items-center justify-center transition"
          >
            <FaVideo />
          </button>

        </div>

      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">

        {chatMessages.length === 0 ? (
          <div className="h-full flex items-center justify-center">

            <div className="text-center text-gray-500">

              <img
                src={selectedUser.photoURL}
                alt=""
                className="w-20 h-20 rounded-full mx-auto mb-3"
              />

              <h3 className="font-bold text-lg">
                {selectedUser.displayName}
              </h3>

              <p>Սկսիր առաջին հաղորդագրությունը</p>

            </div>

          </div>
        ) : (
          chatMessages.map((msg) => (
            <Message
              key={msg.id}
              message={msg}
              currentUser={currentUser}
              deleteMessage={deleteMessage}
            />
          ))
        )}

      </div>

      {/* Bottom */}
      <div className="border-t bg-white p-3">

        <MessageInput
          selectedUser={selectedUser}
          sendMessage={sendMessage}
        />

      </div>

    </div>
  );
}