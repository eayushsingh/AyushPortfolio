import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ayush Singh | Systems Architect & SWE",
  description: "Computer Science student and systems engineer specializing in high-performance Java ecosystems, transactional data safety, and distributed pipeline telemetry.",
  metadataBase: new URL('https://ayushsingh.tech'), // Update this once you buy your domain
  openGraph: {
    title: "Ayush Singh | Systems & Optimization",
    description: "Building ultra-low latency backends and deterministic execution engines for global finance and prop-tech.",
    url: 'https://ayushsingh.tech',
    siteName: 'Ayush Singh Portfolio',
    images: [
      {
        url: '/og-image.jpg', // We will add this image next
        width: 1200,
        height: 630,
        alt: 'Ayush Singh - Systems Architecture Portfolio',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Ayush Singh | Systems Architect",
    description: "Building ultra-low latency backends and deterministic execution engines.",
    images: ['/og-image.jpg'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#09090b" />
        <meta name="color-scheme" content="dark" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
