
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "PHYTO-NET | The Global Plant Intelligence Network",
  description:
    "Born in Rwanda. Built for the world. Explore plant science, research and botanical knowledge.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Sidebar />
        <main className="ml-[272px] min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
