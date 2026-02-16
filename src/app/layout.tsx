import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import TopBar from "@/components/layout/TopBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileCTABar from "@/components/layout/MobileCTABar";
import JsonLd from "@/components/seo/JsonLd";
import { generateLocalBusinessSchema } from "@/components/seo/schemas";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.a-1weedcontrol.com"),
  title: {
    default: "A-1 Weed Control | Professional Weed Removal in Gilbert, AZ",
    template: "%s | A-1 Weed Control",
  },
  description:
    "Family-owned weed control serving Gilbert, Chandler, Mesa & the East Valley for 20+ years. Licensed & insured. Free estimates. Call 480-832-4111.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "A-1 Weed Control",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${montserrat.variable} antialiased`}>
        <JsonLd data={generateLocalBusinessSchema()} />
        <TopBar />
        <Header />
        <main>{children}</main>
        <Footer />
        <MobileCTABar />
      </body>
    </html>
  );
}
