"use client";

import {
  use,
  useEffect,
  useRef,
  useState,
} from "react";

import Hls from "hls.js";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

export default function LivePage({ params }) {
  const videoRef = useRef(null);

  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [user, setUser] = useState(null);
  const [viewerCount, setViewerCount] =
  useState(0);

  const { streamKey } = use(params);

  useEffect(() => {
    const video = videoRef.current;

    const storedUser =
      localStorage.getItem("user");

    if (
      storedUser &&
      storedUser !== "undefined"
    ) {
      setUser(JSON.parse(storedUser));
    }

    const videoSrc = `http://127.0.0.1:8001/live/${streamKey}/index.m3u8`;

    if (Hls.isSupported()) {
      const hls = new Hls();

      hls.loadSource(videoSrc);

      hls.attachMedia(video);
    }

    socket.emit("joinStream", streamKey);

    socket.on("newMessage", (data) => {
      setMessages((prev) => [...prev, data]);
    });
    
    socket.on("viewerUpdate", (count) => {
      setViewerCount(count);
    });

    return () => {
      socket.off("newMessage");
      socket.off("viewerUpdate");
    };
  }, [streamKey]);

  const sendMessage = () => {
    if (!message.trim()) return;

    socket.emit("sendMessage", {
      streamKey,

      username:
        user?.name || "Anonymous",

      message,
    });

    setMessage("");
  };

  return (
  <main className="min-h-screen bg-black text-white px-6 py-8">

    <div className="max-w-7xl mx-auto">

      <div className="mb-6">
        <div className="flex items-center gap-3 mb-3">

          <span className="bg-red-600 px-4 py-1 rounded-full text-sm font-semibold">
            🔴 LIVE
          </span>

          <span className="bg-zinc-800 px-4 py-1 rounded-full text-sm">
            👁 {viewerCount} watching
          </span>
        </div>

        <h1 className="text-4xl font-bold">
          Live Stream
        </h1>

        <p className="text-zinc-400 mt-2">
          Streaming in realtime with HLS + Socket.IO
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">

        <div className="lg:col-span-2">

          <div className="bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl">

            <video
              ref={videoRef}
              controls
              autoPlay
              className="w-full aspect-video bg-black"
            />
          </div>

          <div className="mt-6 bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

            <div className="flex items-center gap-4">

              <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center text-2xl font-bold">
                {user?.name?.charAt(0) || "S"}
              </div>

              <div>
                <h2 className="text-2xl font-bold">
                  {user?.name || "Streamer"}
                </h2>

                <p className="text-zinc-400 mt-1">
                  Creator streaming live now
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 h-[700px] flex flex-col">

          <div className="flex items-center justify-between mb-5">

            <h2 className="text-2xl font-bold">
              Live Chat
            </h2>

            <span className="text-zinc-400 text-sm">
              Realtime
            </span>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 pr-2">

            {messages.map((msg, index) => (
              <div
                key={index}
                className="bg-zinc-800 rounded-2xl p-3"
              >
                <div className="flex items-center gap-2 mb-1">

                  <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-sm font-bold">
                    {msg.username?.charAt(0)}
                  </div>

                  <span className="font-semibold text-red-400">
                    {msg.username}
                  </span>
                </div>

                <p className="text-zinc-200">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex gap-3">

            <input
              type="text"
              placeholder="Send message..."
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
              className="flex-1 bg-zinc-800 rounded-2xl px-4 py-3 outline-none border border-zinc-700 focus:border-red-500"
            />

            <button
              onClick={sendMessage}
              className="bg-red-600 hover:bg-red-700 transition px-6 rounded-2xl font-semibold"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  </main>
 );
}