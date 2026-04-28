import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "block",          // block → нет FOUT, шрифт чёткий с первого фрейма
  adjustFontFallback: false, // без коррекции метрик = без blur-артефактов
});

export const metadata: Metadata = {
  title: "NexusFlow | Автоматизация Бизнес-Процессов",
  description: "Кастомные AI-решения для автоматизации продаж и операционных процессов. Углубляемся в вашу архитектуру — находим узкие горлышки — внедряем за 2–4 недели.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[var(--color-apple-dark)] antialiased">
        {children}
      </body>
    </html>
  );
}
