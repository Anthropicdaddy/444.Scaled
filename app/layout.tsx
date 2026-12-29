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
  title: "444.Scaled — Marketing and operations, connected",
  description:
    "Campaigns, creative and the systems that turn enquiries into sales — run by one accountable partner.",
  metadataBase: new URL("https://444scaled.com"),
  openGraph: {
    title: "444.Scaled — Make growth work beyond the campaign",
    description:
      "Campaigns, creative and the systems that turn enquiries into sales — run by one accountable partner.",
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
