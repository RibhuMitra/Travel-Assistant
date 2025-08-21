import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Travel Guru - Go Routes",
  description: "Interactive travel map with Shadcn UI and Leaflet",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {children}
      </body>
    </html>
  );
}
