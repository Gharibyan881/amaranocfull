import { useState, useEffect } from "react";
import { FaComments, FaTimes } from "react-icons/fa";

import Sidebar from "./Sidebar";
import ChatWindow from "./ChatWindow";

export default function ChatPopup() {
  const [open, setOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);


  // Load messages from localStorage
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem("messages");

    return saved ? JSON.parse(saved) : [];
  });


  // Save messages to localStorage
  useEffect(() => {
    localStorage.setItem(
      "messages",
      JSON.stringify(messages)
    );
  }, [messages]);


  const currentUser = {
    uid: "1",
    displayName: "Samvel",
  };


  // Text message
  const sendMessage = (user, text) => {

    // 🔊 Send sound
    const audio = new Audio("/send.mp3");
    audio.play().catch(() => {});


    const newMessage = {
      id: Date.now(),
      senderId: currentUser.uid,
      receiverId: user.uid,
      type: "text",
      text: text,
      time: new Date().toLocaleTimeString(),
    };


    setMessages((prev) => [
      ...prev,
      newMessage
    ]);

  };


  // Voice message
  const sendVoice = (user, audioUrl) => {

    const newMessage = {
      id: Date.now(),
      senderId: currentUser.uid,
      receiverId: user.uid,
      type: "audio",
      url: audioUrl,
      time: new Date().toLocaleTimeString(),
    };


    setMessages((prev) => [
      ...prev,
      newMessage
    ]);

  };


  // Delete message
  const deleteMessage = (id) => {

    setMessages((prev) =>
      prev.filter((msg) => msg.id !== id)
    );

  };


  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-blue-600 text-white shadow-2xl flex items-center justify-center z-[9999]"
      >
        {open ? (
          <FaTimes size={28}/>
        ) : (
          <FaComments size={28}/>
        )}
      </button>


      {open && (
        <div className="fixed bottom-24 right-6 w-[900px] h-[650px] bg-white rounded-3xl shadow-2xl overflow-hidden z-[9998] flex border">


          <Sidebar
            selectedUser={selectedUser}
            setSelectedUser={setSelectedUser}
          />


          <div className="flex-1">

            <ChatWindow
              selectedUser={selectedUser}
              currentUser={currentUser}
              messages={messages}
              sendMessage={sendMessage}
              sendVoice={sendVoice}
              deleteMessage={deleteMessage}
              startCall={() => {}}
              startVideoCall={() => {}}
            />

          </div>


        </div>
      )}
    </>
  );
}