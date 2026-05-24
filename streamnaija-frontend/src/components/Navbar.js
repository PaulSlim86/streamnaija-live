"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [user, setUser] = useState(null);

  const router = useRouter();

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

  const logout = () => {
    localStorage.removeItem("user");

    setUser(null);

    router.push("/login");
  };

  return (
    <nav className="bg-zinc-950 border-b border-zinc-800 px-8 py-4 flex items-center justify-between sticky top-0 z-50">

      <Link
        href="/"
        className="text-2xl font-bold text-red-500"
      >
        StreamNaija
      </Link>

      <div className="flex items-center gap-6">

        <Link
          href="/"
          className="hover:text-red-400 transition"
        >
          Home
        </Link>

        {user ? (
          <>
            <Link
              href="/dashboard"
              className="hover:text-red-400 transition"
            >
              Dashboard
            </Link>

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center font-bold">
                {user.name?.charAt(0)}
              </div>

              <span className="text-zinc-300">
                {user.name}
              </span>

              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 transition px-4 py-2 rounded-xl"
              >
                Logout
              </button>
            </div>
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="hover:text-red-400 transition"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="bg-red-600 hover:bg-red-700 transition px-4 py-2 rounded-xl"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}