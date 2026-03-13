import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import BottomNav from "../components/layout/BottomNav";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "จิตโรภาสรีสอร์ท PMS",
  description: "ระบบจัดการที่พักและลูกค้าสำหรับจิตโรภาสรีสอร์ทแบบใช้งานง่าย",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className={`${inter.className} bg-gray-50 min-h-screen pb-24`}>
        <main className="max-w-md mx-auto w-full min-h-screen bg-white shadow-sm relative">
          {children}
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
