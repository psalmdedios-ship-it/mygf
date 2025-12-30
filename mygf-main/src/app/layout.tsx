import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MYGF - Your Perfect AI Girlfriend Experience",
  description: "Connect with your ideal AI girlfriend. Chat, customize, and build meaningful relationships in a safe, private environment.",
  keywords: "AI girlfriend, virtual companion, chat, relationship, adult entertainment",
  robots: "noindex, nofollow", // Adult content - restrict search indexing
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#FFB6C1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${inter.className} antialiased bg-gradient-to-br from-pink-50 to-white min-h-screen`}>
        <div className="min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}