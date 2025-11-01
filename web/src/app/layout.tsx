import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin", "latin-ext", "cyrillic"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-8ea496f8.vercel.app"),
  title: "Сегодняшние футбольные матчи — Главное",
  description:
    "Актуальный обзор ключевых футбольных матчей сегодняшнего дня: расписание, интриги и контекст."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={manrope.className}>{children}</body>
    </html>
  );
}
