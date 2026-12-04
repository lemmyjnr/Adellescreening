import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DNA Testing & Drug Screening | Adelle Screening & Testing Services LLC",
    template: "%s | Adelle Screening & Testing Services LLC",
  },
  description:
    "Professional, confidential DNA testing, DOT & non-DOT drug screening, pre-employment testing, and mobile specimen collection in Fort Worth and the greater DFW area.",
  icons: {
    icon: "/assets/images/logo-dark.png",
    apple: "/assets/images/logo-dark.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}