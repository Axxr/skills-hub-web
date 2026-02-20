import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skills Hub | Terminal",
  description: "A collection of development skills and best practices",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen">
        <div className="scan-line min-h-screen">
          {children}
        </div>
      </body>
    </html>
  );
}
