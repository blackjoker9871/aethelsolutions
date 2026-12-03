import type { Metadata, Viewport } from "next";
import { SpartanNavbar } from "@/components/navigation/SpartanNavbar";
import { SmoothScroll } from "@/components/navigation/SmoothScroll";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aethelsolutions Private Limited // Scale Your Ideas. Build with AI.",
  description: "Deploy custom neural agents, LLMs, and automation in one seamless flow.",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#eef0f2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="antialiased light">
      <body className="min-h-screen overflow-x-clip bg-[#eef0f2] text-[#1a1a1a]">
        <SmoothScroll />
        {/* Fixed Top Full-Width Navbar */}
        <SpartanNavbar />
        {/* Main Content strictly starts below the navbar */}
        <div className="pt-16 sm:pt-20 w-full min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
