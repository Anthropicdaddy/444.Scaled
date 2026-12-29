import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "444.Scaled — Help your ads work harder",
  description:
    "We help businesses already running ads get more from their ad spend. Powered by AI, every experience is uniquely tailored to your business — no two are the same.",
  metadataBase: new URL("https://444scaled.com"),
  openGraph: {
    title: "444.Scaled — Make your ad spend unique",
    description:
      "Share your business context and get instantly tailored guidance on how to maximise your ad spend. No two businesses get the same advice.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} h-full`}>
      <body className="min-h-full bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
