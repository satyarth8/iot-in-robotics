import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ProgressProvider } from "@/context/ProgressContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "IoT Robotics Study Platform | B.Tech CSE IoT",
  description: "Interactive exam preparation for Application of IoT in Robotics — Unit 4 & 6. Learn IoT platforms, middleware, edge computing, and robotic applications.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ProgressProvider>{children}</ProgressProvider>
      </body>
    </html>
  );
}
