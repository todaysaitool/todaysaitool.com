import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI 提示词库 - 发现优质 AI 提示词",
  description: "发现、收藏和使用 AI 提示词。支持搜索和按模型、类型分类浏览。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white font-sans text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
        {/* Simple Nav */}
        <header className="border-b border-zinc-100 dark:border-zinc-800">
          <div className="mx-auto flex h-14 max-w-6xl items-center px-4 sm:px-6 lg:px-8">
            <a href="/" className="text-lg font-bold tracking-tight">
              ✨ 提示词库
            </a>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        {/* Simple Footer */}
        <footer className="border-t border-zinc-100 py-6 text-center text-sm text-zinc-400 dark:border-zinc-800 dark:text-zinc-500">
          <p>AI 提示词库 &copy; {new Date().getFullYear()}</p>
        </footer>
      </body>
    </html>
  );
}
