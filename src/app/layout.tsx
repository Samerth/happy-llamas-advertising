import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Happy Llamas Advertising | Boutique Marketing Agency",
    template: "%s | Happy Llamas Advertising",
  },
  description:
    "Boutique marketing agency giving small and growing businesses access to senior-level marketing expertise — without corporate layers, inflated budgets, or unnecessary complexity.",
  openGraph: {
    title: "Happy Llamas Advertising",
    description:
      "Professional. Agile. Adaptable. Strategic marketing for small and growing businesses.",
    type: "website",
    locale: "en_US",
    siteName: "Happy Llamas Advertising",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} h-full`}>
      <body className="flex min-h-full flex-col font-body antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
