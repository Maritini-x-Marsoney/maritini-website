import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "The Maritini Lounge & Garden Restaurant | Bungoma",
  description: "Authentic Kenyan food, signature cocktails, spacious open-air garden, live entertainment, and nearby stays.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="bg-[#0A0A0A] text-[#F5F5F0] antialiased selection:bg-[#D9823B] selection:text-[#0A0A0A]">
        {children}
      </body>
    </html>
  );
}