import { useRef, useEffect, useState } from "react";

export default function VideoCall() {
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerConnection = useRef(null);

  const [roomId] = useState("amaranoc-room");

  useEffect(() => {
    startCall();
  }, []);

  const startCall = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });

    localVideoRef.current.srcObject = stream;

    const pc = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });

    peerConnection.current = pc;

    stream.getTracks().forEach((track) => pc.addTrack(track, stream));

    pc.ontrack = (event) => {
      remoteVideoRef.current.srcObject = event.streams[0];
    };

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        console.log("ICE:", JSON.stringify(event.candidate));
      }
    };

    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);

    console.log("SEND THIS OFFER TO OTHER USER:");
    console.log(JSON.stringify(offer));
  };

  return (
    <div style={{ textAlign: "center", padding: 20 }}>
      <h2>📹 Video Call</h2>

      <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
        <video
          ref={localVideoRef}
          autoPlay
          playsInline
          muted
          style={{ width: 300, border: "2px solid green" }}
        />

        <video
          ref={remoteVideoRef}
          autoPlay
          playsInline
          style={{ width: 300, border: "2px solid red" }}
        />
      </div>

      <p>⚠ Սա demo WebRTC է (2 tabs պետք է բացես)</p>
    </div>
  );
}