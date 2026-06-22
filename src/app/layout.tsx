import type { Metadata } from "next";
import "./globals.css";
import { site } from "@/lib/content";

const faviconUrl = new URL("favicon.svg", site.url).toString();
const manifestUrl = new URL("site.webmanifest", site.url).toString();

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "abstract digital entity",
    "futuristic brand identity",
    "fictional AI lore",
    "mysterious technology website",
    "JFA LKJD KBE",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Abstract luminous lattice identity for JFA;LKJD KBE",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [{ url: faviconUrl, type: "image/svg+xml" }],
    shortcut: [faviconUrl],
    apple: [{ url: faviconUrl, type: "image/svg+xml" }],
  },
  manifest: manifestUrl,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="dark h-full scroll-smooth antialiased"
      style={{ colorScheme: "dark" }}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
