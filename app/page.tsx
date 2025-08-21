"use client";

import Sidebar from "@/components/Sidebar";
import Legend from "@/components/Legend";
import dynamic from "next/dynamic";
import { useState } from "react";
import { MapIcon, HomeIcon, SearchIcon, UserIcon } from "lucide-react";

// Dynamically import Map with SSR disabled
const Map = dynamic(() => import("@/components/Map"), {
  ssr: false,
});

const navLinks = [
  { name: "Home", href: "#", icon: HomeIcon },
  { name: "Search", href: "#", icon: SearchIcon },
  { name: "Map", href: "#", icon: MapIcon },
  { name: "Profile", href: "#", icon: UserIcon },
];

export default function Home() {
  const [active, setActive] = useState("Home");

  return (
    <main className="flex flex-col min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-100">
      {/* 🔹 Navbar */}
      <header
        className="w-full px-10 py-4 flex justify-between items-center shadow-md"
        style={{
          background: "rgba(255, 255, 255, 0.35)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderRadius: "0 0 1.5rem 1.5rem",
          border: "1px solid rgba(255,255,255,0.25)",
        }}
      >
        <h1 className="text-2xl font-extrabold text-blue-600 tracking-wide drop-shadow">
          Go Routes
        </h1>
        <nav className="flex gap-6 text-gray-700 font-medium">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActive(link.name)}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-200 cursor-pointer
                  ${
                    active === link.name
                      ? "bg-white bg-opacity-40 shadow-md text-blue-600"
                      : "hover:bg-white hover:bg-opacity-20 hover:text-blue-500"
                  }
                  `}
                style={{
                  boxShadow:
                    active === link.name
                      ? "0 4px 24px rgba(0, 0, 0, 0.08)"
                      : undefined,
                  backdropFilter: "blur(6px)",
                  WebkitBackdropFilter: "blur(6px)",
                }}
              >
                <Icon size={18} />
                {link.name}
                {active === link.name && (
                  <span className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-2 h-2 bg-blue-500 rounded-full shadow"></span>
                )}
              </a>
            );
          })}
        </nav>
      </header>

      {/* 🔹 Sidebar + Map Layout */}
      <div className="flex flex-1 p-6 gap-6">
        {/* Sidebar */}
        <Sidebar />

        {/* Map + Floating Legend */}
        <div className="flex-1 bg-white shadow rounded-3xl flex items-center justify-center p-3">
          <div className="relative w-[950px] h-[550px] rounded-3xl overflow-hidden shadow-xl border border-gray-200">
            {/* Map */}
            <Map />

            {/* Floating Legend (bottom-right) */}
            <div
              className="absolute bottom-5 right-5 z-[1000] w-56 rounded-2xl shadow-lg p-4"
              style={{
                background: "rgba(255, 255, 255, 0.5)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255,255,255,0.3)",
              }}
            >
              <Legend />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
