import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

const appID = 971008451;

// ԱՅՍՏԵՂ ՊԵՏՔ Է ԴՆԵՍ ՔՈ SERVER SECRET-Ը
const serverSecret = "YOUR_SERVER_SECRET";

export default function VideoCall() {
  const myMeeting = async (element) => {
    const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
      appID,
      serverSecret,
      "room1",
      Date.now().toString(),
      "Samvel"
    );

    const zp = ZegoUIKitPrebuilt.create(kitToken);

    zp.joinRoom({
      container: element,
      sharedLinks: [
        {
          name: "Copy Link",
          url: window.location.href,
        },
      ],
      scenario: {
        mode: ZegoUIKitPrebuilt.OneONoneCall,
      },
      showScreenSharingButton: true,
      showTextChat: true,
    });
  };

  return (
    <div
      ref={myMeeting}
      style={{
        width: "100vw",
        height: "100vh",
      }}
    />
  );
}