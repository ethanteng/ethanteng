import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollReveals } from "@/components/scroll-reveals";
import { Analytics } from "@vercel/analytics/react";
import { SITE } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-grotesk",
});
const title = `Ethan Teng — ${SITE.title}`;

export const metadata: Metadata = {
  title: { template: "%s | Ethan Teng", default: title },
  description: SITE.description,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  metadataBase: new URL("https://ethanteng.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE.name,
    title,
    description: SITE.description,
    images: [
      {
        url: "/ethan-illustration.png",
        width: 1086,
        height: 1448,
        alt: "Illustrated portrait of Ethan Teng",
      },
    ],
  },
  twitter: {
    card: "summary",
    title,
    description: SITE.description,
    images: ["/ethan-illustration.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${grotesk.variable} font-sans antialiased`}>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1} className="min-h-[65vh]">
          {children}
        </main>
        <Footer />
        <ScrollReveals />
        <Analytics />
      </body>
    </html>
  );
}
