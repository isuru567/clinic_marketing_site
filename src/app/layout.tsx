import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { site } from "@/config/site";
import "./globals.css";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Clinic Management System`, template: `%s | ${site.name}` },
  description: site.tagline,
  openGraph: { title: `${site.name} | Clinic Management System`, description: site.tagline, type: "website", siteName: site.name },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={font.variable} data-scroll-behavior="smooth"><body><Navbar /><main>{children}</main><Footer /></body></html>;
}
