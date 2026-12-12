import type { Metadata } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "rentalrights.ca — Know your rights. Know your next step.",
  description:
    "Plain-language tenancy tools for British Columbia and Ontario: check your rights, calculate a rent increase, write a repair-request letter, and prepare to rent. General information, not legal advice. Free to use.",
  // www is the canonical host (the apex 308-redirects to it); hard-coded
  // so canonicals never resolve against the redirecting apex.
  metadataBase: new URL("https://www.rentalrights.ca"),
  openGraph: {
    title: "rentalrights.ca — Know your rights. Know your next step.",
    description:
      "Plain-language tenancy tools for BC and Ontario. Check your rights, calculate a rent increase, and get your next step. Free.",
    type: "website",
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
        className={`${inter.variable} ${sourceSerif.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
