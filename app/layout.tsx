import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://essay-guide-swart.vercel.app"),
  title: "The Essay Guide — Master the Essay and Score 70+ in Section II",
  description:
    "The GAMSAT Section II essay-writing course: structured curriculum, essay feedback, mock exams, and a community of aspiring medical students.",
  icons: {
    icon: "/logo.png",
    apple: "/logo.png",
  },
  openGraph: {
    title: "The Essay Guide — Master the Essay and Score 70+ in Section II",
    description:
      "The GAMSAT Section II essay-writing course: structured curriculum, essay feedback, mock exams, and a community of aspiring medical students.",
    images: ["/course-book-hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
