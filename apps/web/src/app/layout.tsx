import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { ThemeProvider } from "next-themes";
import { siteUrl } from "@/config/site";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "TradeFlux | AI-Powered Global Trade Management",
  description:
    "Explore the TradeFlux platform preview for managing import and export orders, trade documents, shipments and international payments.",
  alternates: { canonical: "/" },
  icons: { icon: "/brand.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSans.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
