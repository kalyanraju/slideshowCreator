import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Slideshow Creator - Create Stunning Slideshow Videos with CSS3 Animations",
  description: "Create stunning slideshow videos with beautiful CSS3 animations, all in your browser. No software installation required.",
  keywords: ["slideshow", "video", "css3", "animations"],
  authors: [{ name: "Kalyan Raju" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Slideshow Creator",
    description: "Create stunning slideshow videos with beautiful CSS3 animations, all in your browser.",
    url: "https://luckytoolkit.com/slideshowcreator",
    siteName: "Lucky Toolkit",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Slideshow Creator",
    description: "Create stunning slideshow videos with beautiful CSS3 animations, all in your browser.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
