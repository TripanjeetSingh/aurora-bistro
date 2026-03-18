import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aurora Bistro — Fine Dining Redefined",
  description:
    "Experience culinary artistry at Aurora Bistro. A premium fine-dining restaurant where flavour meets precision. Reserve your table tonight.",
  keywords: ["fine dining", "restaurant", "aurora bistro", "tasting menu", "culinary experience"],
  openGraph: {
    title: "Aurora Bistro — Fine Dining Redefined",
    description:
      "Experience culinary artistry at Aurora Bistro. A premium fine-dining restaurant where flavour meets precision.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}