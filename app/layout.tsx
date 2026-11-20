import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { company } from "@/lib/company";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: company.seo.title,
  description: company.seo.description,
  openGraph: {
    title: company.seo.title,
    description: company.seo.description,
    siteName: company.name,
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} scroll-smooth motion-reduce:scroll-auto`}
    >
      <body>{children}</body>
    </html>
  );
}
