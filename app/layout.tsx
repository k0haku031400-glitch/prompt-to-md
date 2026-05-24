import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prompt to Markdown",
  description: "Claude向け指示文を詳細なMarkdownプロンプトに変換",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  );
}
