import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { DESCRIPTION, NAME, ROLE, SITE_URL, TONE } from "./site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${NAME} - ${ROLE}`,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: NAME,
    title: `${NAME} - ${ROLE}`,
    description: DESCRIPTION,
    images: [
      {
        url: "/card.png",
        width: 1200,
        height: 630,
        alt: `${NAME} - ${ROLE}`,
      },
    ],
  },
  icons: { icon: "/icon-sa.png", apple: "/icon-sa.png" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: TONE,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
