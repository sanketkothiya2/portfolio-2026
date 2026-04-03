import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "@/lib/theme-provider";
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
  title: "Sanket Kothiya | Full Stack Developer",
  description:
    "Full Stack Developer with 4+ years of experience building scalable web applications with React.js, Spring Boot, Node.js, and AWS.",
  keywords: [
    "Full Stack Developer",
    "React",
    "Spring Boot",
    "Node.js",
    "AWS",
    "Software Engineer",
  ],
  authors: [{ name: "Sanket Kothiya" }],
  openGraph: {
    title: "Sanket Kothiya | Full Stack Developer",
    description:
      "Full Stack Developer with 4+ years of experience building scalable web applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="noise min-h-full flex flex-col" suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
