"use client";

import { useEffect, useState } from "react";

export default function GoLivePage() {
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
        <h1 className="text-2xl font-bold">
          Loading...
        </h1>
      </main>
    );
  }

  const copyKey = () => {
    navigator.clipboard.writeText(
      user.streamKey
    );

    alert("Stream key copied!");
  };

  return (
    <main className="min-h-screen bg-black text-white px-8 py-10">

      <div className="max-w-5xl mx-auto">

        <div className="mb-10">

          <span className="bg-red-600 px-4 py-2 rounded-full text-sm font-semibold">
            🔴 LIVE SETUP
          </span>

          <h1 className="text-5xl font-bold mt-6">
            Go Live
          </h1>

          <p className="text-zinc-400 text-lg mt-3">
            Connect OBS Studio and start streaming
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

            <h2 className="text-2xl font-bold mb-6">
              Stream Configuration
            </h2>

            <div className="space-y-6">

              <div>
                <label className="text-zinc-400 text-sm">
                  RTMP Server
                </label>

                <div className="mt-2 bg-black border border-zinc-700 rounded-2xl p-4 font-mono break-all">
                  rtmp://127.0.0.1:1945/live
                </div>
              </div>

              <div>
                <label className="text-zinc-400 text-sm">
                  Stream Key
                </label>

                <div className="mt-2 bg-black border border-zinc-700 rounded-2xl p-4 font-mono break-all">
                  {user.streamKey}
                </div>
              </div>

              <button
                onClick={copyKey}
                className="w-full bg-red-600 hover:bg-red-700 active:scale-95 transition-all duration-200 rounded-2xl py-4 font-semibold"
              >
                Copy Stream Key
              </button>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

            <h2 className="text-2xl font-bold mb-6">
              OBS Setup Guide
            </h2>

            <div className="space-y-5 text-zinc-300">

              <div className="bg-black border border-zinc-800 rounded-2xl p-5">
                <p className="font-semibold text-white mb-2">
                  Step 1
                </p>

                <p>
                  Open OBS Studio and go to
                  Settings → Stream
                </p>
              </div>

              <div className="bg-black border border-zinc-800 rounded-2xl p-5">
                <p className="font-semibold text-white mb-2">
                  Step 2
                </p>

                <p>
                  Set Service to "Custom"
                </p>
              </div>

              <div className="bg-black border border-zinc-800 rounded-2xl p-5">
                <p className="font-semibold text-white mb-2">
                  Step 3
                </p>

                <p>
                  Paste your RTMP server and stream key
                </p>
              </div>

              <div className="bg-black border border-zinc-800 rounded-2xl p-5">
                <p className="font-semibold text-white mb-2">
                  Step 4
                </p>

                <p>
                  Click "Start Streaming" in OBS
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}