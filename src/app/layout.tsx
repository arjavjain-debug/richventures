import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rich Ventures | Go-to-Market Consulting & Investments",
  description:
    "San Francisco based boutique consulting and investment firm focused on business operations and go-to-market strategy for startups and small businesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
