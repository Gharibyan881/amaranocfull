// import { useState, useEffect, useRef } from "react";

// export default function Chat() {
//   const [messages, setMessages] = useState(() => {
//     const saved = localStorage.getItem("messages");
//     return saved ? JSON.parse(saved) : [];
//   });

//   const [email, setEmail] = useState("");
//   const [text, setText] = useState("");

//   const mediaRecorderRef = useRef(null);
//   const chunksRef = useRef([]);

//   const sendSound = useRef(new Audio("/send.mp3"));

//   useEffect(() => {
//     localStorage.setItem("messages", JSON.stringify(messages));
//   }, [messages]);

//   const playSound = () => {
//     sendSound.current.currentTime = 0;
//     sendSound.current.play().catch(() => {});
//   };

//   const getNameFromEmail = (email) => {
//     if (!email) return "User";

//     const raw = email.split("@")[0];
//     const clean = raw.replace(/[0-9]/g, "");
//     const first = clean.split(/[._-]/)[0];

//     return first
//       ? first.charAt(0).toUpperCase() + first.slice(1)
//       : "User";
//   };

//   const sendMessage = () => {
//     if (!email.trim()) {
//       alert("Գրիր Gmail-ը");
//       return;
//     }

//     if (!text.trim()) return;

//     setMessages((prev) => [
//       ...prev,
//       {
//         id: Date.now(),
//         type: "text",
//         name: getNameFromEmail(email),
//         text,
//         time: new Date().toLocaleTimeString(),
//       },
//     ]);

//     playSound();
//     setText("");
//   };

//   const deleteMessage = (id) => {
//     setMessages((prev) => prev.filter((m) => m.id !== id));
//   };

//   const startRecording = async () => {
//     try {
//       const stream = await navigator.mediaDevices.getUserMedia({
//         audio: true,
//       });

//       const recorder = new MediaRecorder(stream);

//       mediaRecorderRef.current = recorder;
//       chunksRef.current = [];

//       recorder.ondataavailable = (e) => {
//         if (e.data.size > 0) {
//           chunksRef.current.push(e.data);
//         }
//       };

//       recorder.onstop = () => {
//         const blob = new Blob(chunksRef.current, {
//           type: "audio/webm",
//         });

//         const url = URL.createObjectURL(blob);

//         setMessages((prev) => [
//           ...prev,
//           {
//             id: Date.now(),
//             type: "audio",
//             name: getNameFromEmail(email),
//             url,
//             time: new Date().toLocaleTimeString(),
//           },
//         ]);

//         playSound();

//         stream.getTracks().forEach((track) => track.stop());
//       };

//       recorder.start();
//     } catch (err) {
//       console.error(err);
//       alert("Microphone access denied");
//     }
//   };

//   const stopRecording = () => {
//     mediaRecorderRef.current?.stop();
//   };

//   return (
//     <div
//       style={{
//         width: "100%",
//         height: "100%",
//         display: "flex",
//         flexDirection: "column",
//         background: "#f5f7fb",
//         padding: 10,
//         boxSizing: "border-box",
//       }}
//     >
//       <input
//         type="email"
//         placeholder="Գրիր Gmail-ը..."
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         style={{
//           padding: 10,
//           borderRadius: 8,
//           border: "1px solid #ccc",
//           marginBottom: 10,
//         }}
//       />

//       <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
//         <button
//           onClick={() => window.open("/video-call", "_blank")}
//           style={{
//             flex: 1,
//             padding: 10,
//             border: "none",
//             borderRadius: 8,
//             background: "#ff7e42",
//             color: "#fff",
//           }}
//         >
//           📹 Video
//         </button>

//         <button
//           style={{
//             flex: 1,
//             padding: 10,
//             border: "none",
//             borderRadius: 8,
//             background: "#4caf50",
//             color: "#fff",
//           }}
//         >
//           📞 Call
//         </button>

//         <button
//           onMouseDown={startRecording}
//           onMouseUp={stopRecording}
//           onTouchStart={startRecording}
//           onTouchEnd={stopRecording}
//           style={{
//             width: 60,
//             border: "none",
//             borderRadius: 8,
//             background: "#e53935",
//             color: "#fff",
//             fontSize: 20,
//           }}
//         >
//           🎙️
//         </button>
//       </div>

//       <div
//         style={{
//           flex: 1,
//           overflowY: "auto",
//           background: "#fff",
//           border: "1px solid #ddd",
//           borderRadius: 8,
//           padding: 10,
//         }}
//       >
//         {messages.map((msg) => (
//           <div
//             key={msg.id}
//             style={{
//               background: "#e8f1ff",
//               borderRadius: 8,  
//               padding: 10,
//               marginBottom: 8,
//             }}
//           >
//             <b>{msg.name}</b>

//             <div
//               style={{
//                 fontSize: 12,
//                 color: "#666",
//               }}
//             >
//               {msg.time}
//             </div>

//             {msg.type === "text" ? (
//               <p>{msg.text}</p>
//             ) : (
//               <audio controls src={msg.url} />
//             )}

//             <button
//               onClick={() => deleteMessage(msg.id)}
//               style={{
//                 marginTop: 5,
//                 background: "red",
//                 color: "#fff",
//                 border: "none",
//                 borderRadius: 5,
//                 padding: "5px 10px",
//               }}
//             >
//               ❌
//             </button>
//           </div>
//         ))}
//       </div>

//       <div
//         style={{
//           display: "flex",
//           gap: 8,
//           marginTop: 10,
//         }}
//       >
//         <input
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//           placeholder="Գրիր հաղորդագրություն..."
//           style={{
//             flex: 1,
//             padding: 10,
//             borderRadius: 8,
//             border: "1px solid #ccc",
//           }}
//         />

//         <button
//           onClick={sendMessage}
//           style={{
//             padding: "0 18px",
//             border: "none",
//             borderRadius: 8,
//             background: "#1976d2",
//             color: "#fff",
//           }}
//         >
//           ➤
//         </button>
//       </div>
//     </div>
//   );
// }