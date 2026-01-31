import type { Metadata } from "next";
// import { Inter, Outfit } from "next/font/google"; // Temporarily disabled due to build error
import "./globals.css";

/*
const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});
*/

export const metadata: Metadata = {
  title: "The Himalayan Hideout | Coming Soon",
  description: "A luxury resort in Kasol offering rooms, cottages, tents, and unforgettable experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`antialiased bg-background text-foreground font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
