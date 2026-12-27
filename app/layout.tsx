import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, National_Park } from "next/font/google";
import { ThemeScript } from "@/components/theme-script";
import { site } from "@/lib/site";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible_Next({
  variable: "--font-atkinson",
  subsets: ["latin"],
  adjustFontFallback: false,
});

const nationalPark = National_Park({
  variable: "--font-national-park",
  subsets: ["latin"],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  // The site is for friends and family, so ask search engines not to list it.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      // The theme script sets data-theme before React loads.
      suppressHydrationWarning
      className={`${atkinson.variable} ${nationalPark.variable} antialiased`}
    >
      <head>
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}
