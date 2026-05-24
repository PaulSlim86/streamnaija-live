import "./globals.css";

import Navbar from "@/components/Navbar";
import SideBar from "@/components/Sidebar";

export const metadata = {
  title: "StreamNaija",
  description: "Streaming Platform",
};

export default function RootLayout({
  children,
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">

        <div className="flex">

          <SideBar />

          <div className="flex-1 min-h-screen">

            <Navbar />

            <main>
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}