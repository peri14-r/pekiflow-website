import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";

const space = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jbmono",
  display: "swap",
});

export const metadata = {
  title: "Pekiflow — Automation for Coaching Businesses",
  description:
    "Pekiflow builds the systems that confirm bookings, follow up on WhatsApp, and turn webinar attendees into closed clients — automatically.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${space.variable} ${inter.variable} ${jbmono.variable}`}>
      <body className="font-body antialiased">
        <div className="bg-grid" />
        <div className="glow bg-teal w-[600px] h-[600px] -top-52 left-1/2 -translate-x-1/2" />
        <Nav />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
