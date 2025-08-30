import React, { useEffect, useRef, useState } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:3002"); // Update signaling server URL

const MeetingRoom: React.FC = () => {
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const [pc, setPc] = useState<RTCPeerConnection | null>(null);
  const [localStream, setLocalStream] = useState<MediaStream | null>(null);
  const [roomId, setRoomId] = useState<string>("");
  const [joined, setJoined] = useState<boolean>(false);

  useEffect(() => {
    if (!joined) return;

    const peer = new RTCPeerConnection({
      iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });
    setPc(peer);

    let stream: MediaStream;

    navigator.mediaDevices
      .getUserMedia({ video: true, audio: true })
      .then((mediaStream) => {
        stream = mediaStream;
        setLocalStream(mediaStream);
        if (localVideoRef.current) {
          localVideoRef.current.srcObject = mediaStream;
        }
        mediaStream.getTracks().forEach((track) =>
          peer.addTrack(track, mediaStream)
        );
      })
      .catch((err) => {
        if (err.name === "NotAllowedError") {
          alert("Camera and microphone access was denied. Please enable permissions.");
        } else if (err.name === "NotFoundError") {
          alert("No camera or microphone found. Please connect a device.");
        } else {
          console.error("Error accessing media devices:", err);
        }
      });

    peer.ontrack = (event) => {
      if (remoteVideoRef.current) {
        remoteVideoRef.current.srcObject = event.streams[0];
      }
    };

    peer.onicecandidate = (event) => {
      if (event.candidate) {
        socket.emit("ice-candidate", { roomId, candidate: event.candidate });
      }
    };

    const handleIceCandidate = async (candidate: RTCIceCandidateInit) => {
      try {
        await peer.addIceCandidate(new RTCIceCandidate(candidate));
      } catch (err) {
        console.error("Error adding ICE candidate", err);
      }
    };

    const handleOffer = async (data: { offer: RTCSessionDescriptionInit }) => {
      try {
        await peer.setRemoteDescription(new RTCSessionDescription(data.offer));
        const answer = await peer.createAnswer();
        await peer.setLocalDescription(answer);
        socket.emit("answer", { roomId, answer });
      } catch (err) {
        console.error("Error handling offer:", err);
      }
    };

    const handleAnswer = async (data: { answer: RTCSessionDescriptionInit }) => {
      try {
        await peer.setRemoteDescription(new RTCSessionDescription(data.answer));
      } catch (err) {
        console.error("Error handling answer:", err);
      }
    };

    socket.on("ice-candidate", handleIceCandidate);
    socket.on("offer", handleOffer);
    socket.on("answer", handleAnswer);

    return () => {
      socket.off("ice-candidate", handleIceCandidate);
      socket.off("offer", handleOffer);
      socket.off("answer", handleAnswer);

      if (peer) peer.close();
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [joined, roomId]);

  const handleJoin = () => {
    if (!roomId) return alert("Please enter a room ID");
    setJoined(true);
    socket.emit("join-room", roomId);
  };

  const startCall = async () => {
    if (!pc) return;
    try {
      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      socket.emit("offer", { roomId, offer });
    } catch (err) {
      console.error("Error starting call:", err);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/videos/img3.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/60 z-10"></div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen px-4">
        <h1 className="text-4xl font-bold text-white drop-shadow mb-10">
          Real-Time Meeting
        </h1>

        {!joined ? (
          <div className="backdrop-blur-md bg-white/20 border border-white/40 shadow-xl rounded-2xl p-8 w-full max-w-md text-center">
            <h2 className="text-xl font-semibold text-white mb-6 drop-shadow">
              Enter Meeting ID
            </h2>
            <input
              type="text"
              placeholder="Room ID"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              className="w-full px-4 py-2 mb-5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/70 text-gray-900 placeholder-gray-600"
            />
            <button
              onClick={handleJoin}
              className="w-full px-5 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-orange-600 transition-all shadow-lg"
            >
              🚀 Join Room
            </button>
          </div>
        ) : (
          <>
            <div className="flex gap-8 mt-6 flex-wrap justify-center">
              <div className="p-2 backdrop-blur-sm bg-white/30 shadow-lg rounded-xl">
                <p className="text-center text-sm font-medium text-white">
                  You
                </p>
                <video
                  ref={localVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-72 h-52 bg-black rounded-lg"
                />
              </div>
              <div className="p-2 backdrop-blur-sm bg-white/30 shadow-lg rounded-xl">
                <p className="text-center text-sm font-medium text-white">
                  Participant
                </p>
                <video
                  ref={remoteVideoRef}
                  autoPlay
                  playsInline
                  className="w-72 h-52 bg-black rounded-lg"
                />
              </div>
            </div>

            <button
              onClick={startCall}
              disabled={!pc}
              className="mt-6 px-8 py-3 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition-all shadow-md disabled:opacity-50"
            >
              ▶️ Start Meeting
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default MeetingRoom;
