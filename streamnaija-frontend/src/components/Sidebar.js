"use client";

import { useState } from "react";

import Link from "next/link";

import { usePathname } from "next/navigation";

import {
  Home,
  LayoutDashboard,
  Radio,
  Video,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function SideBar() {
  const pathname = usePathname();

  const [collapsed, setCollapsed] =
    useState(false);

  const links = [
    {
      name: "Home",
      href: "/",
      icon: Home,
    },
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Go Live",
      href: "/go-live",
      icon: Radio,
    },
    {
      name: "Streams",
      href: "/",
      icon: Video,
    },
    {
      name: "Settings",
      href: "/settings",
      icon: Settings,
    },
  ];

  return (
    <aside
      className={`hidden lg:flex flex-col min-h-screen bg-zinc-950 border-r border-zinc-800 px-4 py-6 sticky top-0 transition-all duration-300 ${
        collapsed ? "w-24" : "w-72"
      }`}
    >

      <div className="flex items-center justify-between mb-10">

        {!collapsed && (
          <div>
            <h1 className="text-3xl font-extrabold text-red-500">
              StreamNaija
            </h1>

            <p className="text-zinc-500 mt-2">
              Creator Platform
            </p>
          </div>
        )}

        <button
          onClick={() =>
            setCollapsed(!collapsed)
          }
          className="bg-zinc-900 hover:bg-zinc-800 transition p-3 rounded-xl"
        >
          {collapsed ? (
            <ChevronRight size={20} />
          ) : (
            <ChevronLeft size={20} />
          )}
        </button>
      </div>

      <nav className="space-y-3">

        {links.map((link) => {
          const Icon = link.icon;

          const active =
            pathname === link.href;

          return (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center ${
                collapsed
                  ? "justify-center"
                  : "gap-4"
              } px-5 py-4 rounded-2xl transition-all duration-200 ${
                active
                  ? "bg-red-600 text-white shadow-lg shadow-red-900/30"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
              }`}
            >
              <Icon size={22} />

              {!collapsed && (
                <span className="font-medium">
                  {link.name}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="mt-auto">

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5">

            <div className="flex items-center gap-3 mb-4">

              <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />

              <p className="font-semibold">
                Platform Status
              </p>
            </div>

            <div className="space-y-3 text-sm text-zinc-400">

              <div className="flex justify-between">
                <span>RTMP</span>

                <span className="text-green-400">
                  Online
                </span>
              </div>

              <div className="flex justify-between">
                <span>Chat</span>

                <span className="text-green-400">
                  Active
                </span>
              </div>

              <div className="flex justify-between">
                <span>Streaming</span>

                <span className="text-green-400">
                  Healthy
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}