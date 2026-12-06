import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "cyrillic"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Конвертер единиц — Английские ↔ Метрические",
  description:
    "Школьный проект: перевод единиц измерения из английской (имперской) системы в метрическую. Длина, масса, температура, скорость, объём и площадь.",
  keywords: [
    "конвертер единиц",
    "имперская система",
    "метрическая система",
    "перевод единиц",
    "школьный проект",
  ],
  authors: [{ name: "Школьный проект" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
