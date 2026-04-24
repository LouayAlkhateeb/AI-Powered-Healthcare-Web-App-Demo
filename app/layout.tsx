import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HealthConnect - Patient Support",
  description: "AI-powered patient intake and support system for healthcare providers",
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
