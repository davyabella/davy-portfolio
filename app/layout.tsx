import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const plexSans = localFont({
  src: "../public/fonts/ibm-plex-sans-latin.woff2",
  variable: "--font-plex-sans",
  weight: "400 700",
});

const plexMono = localFont({
  src: "../public/fonts/ibm-plex-mono-latin.woff2",
  variable: "--font-plex-mono",
  weight: "400 600",
});

export const metadata: Metadata = {
  title: "Davy Jean Abella | Data Analyst & Researcher",
  description:
    "Portfolio of Davy Jean Abella, Data Analyst and Researcher, using computational and statistical analysis to turn complex environmental data into clear insights.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

