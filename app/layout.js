import "./globals.css";
import "./components.css";
import { Inter, Space_Grotesk } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
});

export const metadata = {
  title: "Webscape Studio — Design & Development for Brands That Stand Out",
  description:
    "Webscape is a design and development studio that creates high-end websites for businesses of every kind — corporate, e-commerce, B2B, SaaS, and more.",
  openGraph: {
    title: "Webscape Studio — Websites That Help Brands Stand Out",
    description:
      "Strategy, motion, and engineering under one roof. We design and build exceptional websites for ambitious brands.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}