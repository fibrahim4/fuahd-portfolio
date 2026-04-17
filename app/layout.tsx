import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fuahd Ibrahim | AI, Software, and Digital Experiences",
  description:
    "Portfolio website for Fuahd Ibrahim, an Indianapolis-based software development student focused on AI, web development, and digital experiences."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
