import type { Metadata } from "next";
import { Literata } from "next/font/google";
import "./globals.css";

// font import
const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

// website metadata
export const metadata: Metadata = {
  title: "Pic2Poem – AI-Generated Poetry from Your Images",
  description:
    "Turn your photos into beautiful poems. Upload an image and let AI craft a unique literary piece inspired by its themes and emotions.",
  keywords: [
    "poetry",
    "poem",
    "AI poetry",
    "image to poem",
    "AI art",
    "poem generator",
    "creative AI",
    "literary AI",
    "Gemini AI",
  ],
  authors: [{ name: "Edward Ijeruh" }],
  openGraph: {
    title: "Pic2Poem – Turn Your Images into Poems",
    description:
      "Upload any image and let AI create a heartfelt poem inspired by it.",
    type: "website",
    url: "https://pic2poem.example.com", // rmember to change this to the actual site link
  },
};

// website layout export
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${literata.variable} antialiased`}>{children}</body>
    </html>
  );
}
