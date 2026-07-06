const startRecording = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const recorder = new MediaRecorder(stream);

    mediaRecorderRef.current = recorder;
    chunksRef.current = [];
    mediaStreamRef.current = stream;

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) {
        chunksRef.current.push(e.data);
      }
    };

    recorder.onerror = (err) => {
      console.error("Recorder error:", err);
      stream.getTracks().forEach((track) => track.stop());
    };

    recorder.onstop = () => {
      const blob = new Blob(chunksRef.current, { type: "audio/webm" });
      const url = URL.createObjectURL(blob);

      stream.getTracks().forEach((track) => track.stop());

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          type: "audio",
          url,
          time: new Date().toLocaleTimeString(),
        },
      ]);
    };

    recorder.start(1000); // միայն մեկ անգամ
  } catch (err) {
    console.error("Mic error:", err);
    alert("Microphone access denied ❌");
  }
};