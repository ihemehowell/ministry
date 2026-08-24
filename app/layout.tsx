import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import AppShell from "@/components/app-shell";


const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "MSHD Portal — MIV School of Healing & Deliverance",
  description: "Student portal for the MIV School of Healing & Deliverance",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="bg-bg font-sans">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}