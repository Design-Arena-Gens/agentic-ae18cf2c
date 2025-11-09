import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Usage Frequency Survey",
  description: "Survey about platform and media usage frequency",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
