import "./globals.css";
import "./components.css";
import { Inter, Space_Grotesk } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
});

export const metadata = {
  title: "Webscape Studio — Websites & B2B Platforms that Convert",
  description:
    "Webscape Studio designs and builds stunning websites and B2B platforms that turn visitors into customers. Strategy, design, engineering — under one roof.",
  openGraph: {
    title: "Webscape Studio — Websites that Convert",
    description:
      "We design and build high-performance websites and B2B platforms for companies that mean business.",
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