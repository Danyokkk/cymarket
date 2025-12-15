import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./globals.css";
import Providers from "@/components/shared/Providers";
import Navbar from "@/components/shared/Navbar";
import { CustomCursor } from "@/components/ui/custom-cursor";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Cyprus Marketplace",
  description: "Buy, Sell, Rent in Cyprus",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.className} antialiased min-h-screen bg-background text-foreground selection:bg-[#CBC3E3] selection:text-[#0B0B0D]`}
        suppressHydrationWarning
      >
        <Providers>
          <CustomCursor />
          <Navbar />
          <main className="container py-6">
            {children}
          </main>
        </Providers>
      </body>
    </html>
  );
}
