import type { Metadata } from "next";
import { Caveat_Brush, Kaushan_Script, Nunito } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import "./globals.css";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });
const kaushan = Kaushan_Script({ variable: "--font-kaushan", weight: "400", subsets: ["latin"] });
const caveat = Caveat_Brush({ variable: "--font-caveat", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${site.name} | House Cleaning in ${site.serviceArea}`,
  description: `${site.tagline} Reliable, friendly, thorough home cleaning in ${site.serviceAreas.join(", ")} and surrounding areas. Free quotes.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} ${kaushan.variable} ${caveat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
