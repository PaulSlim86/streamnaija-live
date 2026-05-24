"use client";

import { useEffect, useState } from "react";
import axios from "axios";

import {
  Eye,
  MessageCircle,
  Radio,
} from "lucide-react";

export default function Home() {
  const [channels, setChannels] = useState([]);

  useEffect(() => {
    fetchChannels();

    const interval = setInterval(() => {
      fetchChannels();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const fetchChannels = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/live/channels"
      );

      setChannels(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white px-8 py-10">

      <section className="relative rounded-3xl overflow-hidden mb-14 border border-zinc-800">

        <div className="absolute inset-0">

          <img
            src="https://images.unsplash.com/photo-1542751110-97427bbecf20"
            alt="Hero Banner"
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/30" />
        </div>

        <div className="relative z-10 px-10 py-24 max-w-3xl">

          <span className="bg-red-600 px-4 py-2 rounded-full text-sm font-semibold inline-block mb-6">
            🔴 FEATURED STREAM
          </span>

          <h1 className="text-6xl font-extrabold leading-tight">
            Stream Live.
            <br />
            Build Community.
          </h1>

          <p className="text-zinc-300 text-xl mt-6 leading-relaxed">
            StreamNaija combines livestreaming,
            realtime chat, HLS playback,
            and creator tools into one platform.
          </p>

          <div className="flex gap-4 mt-10">

            <a
              href="/dashboard"
              className="bg-red-600 hover:bg-red-700 transition px-8 py-4 rounded-2xl font-semibold text-lg"
            >
              Start Streaming
            </a>

            <a
              href="#live"
              className="bg-zinc-800 hover:bg-zinc-700 transition px-8 py-4 rounded-2xl font-semibold text-lg"
            >
              Watch Live
            </a>
          </div>
        </div>
      </section>

      <div
        id="live"
        className="flex items-center justify-between mb-10"
      >
        <div>

          <div className="flex items-center gap-3">

            <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />

            <h2 className="text-3xl font-bold">
              Live Streams
            </h2>
          </div>

          <p className="text-zinc-400 mt-2">
            Discover creators broadcasting live now
          </p>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 px-5 py-3 rounded-2xl">

          <span className="text-zinc-400 text-sm">
            Active Channels
          </span>

          <p className="text-2xl font-bold mt-1">
            {channels.length}
          </p>
        </div>
      </div>

      {channels.length === 0 ? (
        <div className="flex items-center justify-center h-[50vh]">

          <div className="text-center">

            <p className="text-5xl mb-4">
              📡
            </p>

            <h2 className="text-3xl font-bold">
              No creators are live
            </h2>

            <p className="text-zinc-500 mt-3">
              Check back later
            </p>
          </div>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8">

          {channels.map((channel) => (
            <a
              key={channel.streamKey}
              href={`/live/${channel.streamKey}`}
              className="group"
            >
              <div className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden hover:border-red-500 transition-all duration-300 hover:translate-y-[-4px]">

                <div className="relative h-64 overflow-hidden">

                  <img
                    src={`https://picsum.photos/800/500?random=${channel.streamKey}`}
                    alt="Thumbnail"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                  <div className="absolute top-4 left-4 flex items-center gap-2">

                    <div className="bg-red-600 px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-2">
                      <Radio size={14} />
                      LIVE
                    </div>

                    <div className="bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      <Eye size={14} />
                      {channel.viewers}
                    </div>
                  </div>

                  <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                    HD
                  </div>
                </div>

                <div className="p-5">

                  <div className="flex gap-4">

                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-red-500 to-pink-600 flex items-center justify-center text-xl font-bold shrink-0">
                      {channel.name?.charAt(0)}
                    </div>

                    <div className="flex-1">

                      <h2 className="text-xl font-bold group-hover:text-red-400 transition">
                        {channel.name}'s Stream
                      </h2>

                      <p className="text-zinc-400 mt-1 text-sm">
                        Streaming live with realtime interaction
                      </p>

                      <div className="flex items-center gap-4 mt-4 text-sm text-zinc-500">

                        <span className="flex items-center gap-1">
                          <MessageCircle size={14} />
                          Chat
                        </span>

                        <span>
                          ⚡ Ultra Low Latency
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      )}
    </main>
  );
}