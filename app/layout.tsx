import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FarmTable Bistro | Farm-to-Table Restaurant",
  description:
    "Experience the finest farm-to-table dining. Fresh, seasonal ingredients sourced directly from our local farm partners.",
  keywords: "farm to table, organic restaurant, seasonal menu, local ingredients",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&family=Source+Sans+Pro:wght@300;400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-cream antialiased">{children}</body>
    </html>
  );
}
