"use client";


import Sidebar from "@/components/Sidebar";


import dynamic from "next/dynamic";

// Dynamically import Map with SSR disabled
const Map = dynamic(() => import("@/components/Map"), {
  ssr: false,
});

export default function Home() {
  return (
    <main className="flex min-h-screen bg-gray-50 p-6 gap-6">
      <Sidebar />
      <div className="flex-1 bg-white shadow rounded-2xl flex items-center justify-center">
        <Map />
      </div>
    </main>
  );
}

