import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://smilecare-dental.vercel.app"),
  title: {
    default: "SmileCare Dental — Painless, Modern Dental Care",
    template: "%s | SmileCare Dental",
  },
  description:
    "SmileCare Dental offers expert, painless dental treatments for all ages. From checkups to implants — your smile is in safe hands.",
  keywords: [
    "dental clinic",
    "dentist",
    "teeth whitening",
    "dental implants",
    "braces",
    "family dentistry",
    "painless dentistry",
    "SmileCare Dental",
  ],
  authors: [{ name: "SmileCare Dental" }],
  creator: "SmileCare Dental",
  openGraph: {
    title: "SmileCare Dental — Healthy Smiles Start Here",
    description:
      "Modern, painless dental care for the whole family. Book your appointment today.",
    url: "https://smilecare-dental.vercel.app",
    siteName: "SmileCare Dental",
    images: [
      {
        url: "/og-image.png", 
        width: 1200,
        height: 630,
        alt: "SmileCare Dental Clinic",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SmileCare Dental — Healthy Smiles Start Here",
    description:
      "Modern, painless dental care for the whole family. Book your appointment today.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#14B8A6", 
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
