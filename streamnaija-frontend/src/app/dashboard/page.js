"use client";

import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser =
      localStorage.getItem("user");

    if (
      storedUser &&
      storedUser !== "undefined"
    ) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  if (!user) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl mb-4">
            ⏳
          </p>

          <h1 className="text-2xl font-bold">
            Loading dashboard...
          </h1>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-8 py-10">

      <div className="max-w-7xl mx-auto">

        <div className="mb-10">
          <h1 className="text-5xl font-bold">
            Creator Dashboard
          </h1>

          <p className="text-zinc-400 mt-3 text-lg">
            Manage your streams and content
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-8">

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

              <div className="flex items-center gap-5">

                <div className="w-24 h-24 rounded-full bg-red-600 flex items-center justify-center text-4xl font-bold">
                  {user.name?.charAt(0)}
                </div>

                <div>
                  <h2 className="text-3xl font-bold">
                    {user.name}
                  </h2>

                  <p className="text-zinc-400 mt-2">
                    {user.email}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

              <div className="flex items-center justify-between mb-5">

                <h2 className="text-2xl font-bold">
                  Stream Key
                </h2>

                <span className="bg-red-600 px-4 py-1 rounded-full text-sm">
                  Private
                </span>
              </div>

              <div className="bg-black border border-zinc-700 rounded-2xl p-5 break-all text-zinc-300 font-mono">
                {user.streamKey}
              </div>

              <div className="mt-5 space-y-3 text-zinc-400">

                <p>
                  <span className="text-white font-semibold">
                    Server:
                  </span>{" "}
                  rtmp://127.0.0.1:1945/live
                </p>

                <p>
                  <span className="text-white font-semibold">
                    Playback:
                  </span>{" "}
                  http://127.0.0.1:8001/live/{user.streamKey}/index.m3u8
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

              <h2 className="text-2xl font-bold mb-6">
                Quick Actions
              </h2>

              <div className="space-y-4">

                <a
                  href="/go-live"
                  className="block text-center w-full bg-red-600 hover:bg-red-700 active:scale-95 transition-all duration-200 rounded-2xl py-4 font-semibold shadow-lg shadow-red-900/30"
                >
                  Start Streaming
                </a>

                <button
                  className="w-full bg-zinc-800 hover:bg-zinc-700 active:scale-95 transition-all duration-200 rounded-2xl py-4 font-semibold cursor-pointer"
                >
                  Upload Movie
                </button>

                <button
                  className="w-full bg-zinc-800 hover:bg-zinc-700 active:scale-95 transition-all duration-200 rounded-2xl py-4 font-semibold cursor-pointer"
                >
                  View Analytics
                </button>
              </div>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

              <h2 className="text-2xl font-bold mb-5">
                Stream Tips
              </h2>

              <ul className="space-y-4 text-zinc-400">

                <li>
                  🎥 Use OBS Studio for streaming
                </li>

                <li>
                  ⚡ Stable internet improves quality
                </li>

                <li>
                  🔑 Never share your stream key
                </li>

                <li>
                  📡 Stream appears automatically when live
                </li>
              </ul>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">

              <h2 className="text-2xl font-bold mb-5">
                Platform Status
              </h2>

              <div className="space-y-4">

                <div className="flex items-center justify-between">

                  <span className="text-zinc-400">
                    RTMP Server
                  </span>

                  <span className="text-green-400 font-semibold">
                    Online
                  </span>
                </div>

                <div className="flex items-center justify-between">

                  <span className="text-zinc-400">
                    HLS Streaming
                  </span>

                  <span className="text-green-400 font-semibold">
                    Active
                  </span>
                </div>

                <div className="flex items-center justify-between">

                  <span className="text-zinc-400">
                    Live Chat
                  </span>

                  <span className="text-green-400 font-semibold">
                    Connected
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}