import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "In8Love Wellness | Holistic Chiropractic Care in Los Angeles",
    template: "%s | In8Love Wellness",
  },
  description: "Structural chiropractic care, acupuncture, and holistic therapies in West LA. Helping your body remember how to heal itself. Book your first visit.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "In8Love Wellness",
    description: "Premium wellness clinic in West LA — chiropractic, acupuncture, spinal decompression and more.",
    url: "/",
    siteName: "In8Love Wellness",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
