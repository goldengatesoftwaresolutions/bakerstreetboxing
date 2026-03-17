import type { Metadata } from "next";
import { Geist, Geist_Mono, UnifrakturMaguntia } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const unifrakturMaguntia = UnifrakturMaguntia({
  variable: "--font-unifraktur-maguntia",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://goldengatesoftwaresolutions.github.io/bakerstreetboxing",
  ),
  title: {
    default: "Baker Street Boxing",
    template: "%s | Baker Street Boxing",
  },
  description:
    "Baker Street Boxing is a high-energy boxing gym with expert coaching, youth and adult classes, open gym hours, and gym merch.",
  openGraph: {
    title: "Baker Street Boxing",
    description:
      "Baker Street Boxing is a high-energy boxing gym with expert coaching, youth and adult classes, open gym hours, and gym merch.",
    url: "https://goldengatesoftwaresolutions.github.io/bakerstreetboxing",
    siteName: "Baker Street Boxing",
    images: [
      {
        url: "/og-image.png",
        width: 900,
        height: 506,
        alt: "Baker Street Boxing members posing in branded training apparel",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Baker Street Boxing",
    description:
      "Baker Street Boxing is a high-energy boxing gym with expert coaching, youth and adult classes, open gym hours, and gym merch.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${unifrakturMaguntia.variable}`}
      >
        <div className="site-shell">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
