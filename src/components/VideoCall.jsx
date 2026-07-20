import { useEffect, useRef } from "react";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

const appID = 971008451;

export default function VideoCall({
  selectedUser,
  currentUser,
  endVideoCall,
}) {
  const meetingRef = useRef(null);

  useEffect(() => {
    if (!meetingRef.current) return;

    const roomID = `room_${selectedUser.uid}`;

    const kitToken =
      ZegoUIKitPrebuilt.generateKitTokenForTest(
        appID,
        "YOUR_SERVER_SECRET",
        roomID,
        currentUser.uid,
        currentUser.displayName
      );

    const zp = ZegoUIKitPrebuilt.create(kitToken);

    zp.joinRoom({
      container: meetingRef.current,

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

      onLeaveRoom() {
        endVideoCall();
      },
    });
  }, []);

  return (
    <div className="fixed inset-0 bg-black z-[9999]">

      <div
        ref={meetingRef}
        className="w-full h-full"
      />

    </div>
  );
}