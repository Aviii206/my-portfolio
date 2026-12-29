import type { Metadata, Viewport } from "next";
import { Alexandria, Inter } from "next/font/google";
import { Providers } from "@/components/Providers";
import { profile } from "@/data/portfolio";
import "./globals.css";

const alexandria = Alexandria({ variable: "--font-alexandria", subsets: ["latin"] });

// Only used for the "AS" logo.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: "700", preload: false });

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: profile.metaDescription,
  openGraph: {
    title: `${profile.name} | ${profile.role}`,
    description: profile.metaDescription,
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#121212" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${alexandria.variable} ${inter.variable} antialiased`}>
      <body className="font-sans font-light text-white">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
