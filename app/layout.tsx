import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MEIKAN Admin",
  description: "MEIKAN admin dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
