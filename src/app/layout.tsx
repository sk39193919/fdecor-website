import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "F Decor Furnishing | Live Beautiful",
  description:
    "F Decor Furnishing — Premium luxury furnishing brand. Curtains, Blinds, Upholstery, Wallpapers, Wooden Flooring & more. Serving INOX, Taj Hotels, Indian Parliament and more.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" style={{ background: "#0D0D0D" }}>
      <head>
        {/* Preload hero image — starts fetch before React hydrates */}
        <link rel="preload" as="image" href="/images/DSC08518.jpg.jpeg" />
        {/* External resource hints */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="dns-prefetch" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className="antialiased" style={{ background: "#0D0D0D" }}>
        {children}
      </body>
    </html>
  );
}
