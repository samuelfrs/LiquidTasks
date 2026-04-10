import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Liquid Tasks | Portfolio",
  description: "A Neo-Brutalist Task Manager. Built with Next.js & LocalStorage.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-charcoal text-white selection:bg-neon-green selection:text-black">
        {children}
      </body>
    </html>
  );
}
