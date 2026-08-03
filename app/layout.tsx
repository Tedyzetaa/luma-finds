import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luma Finds",
  description: "Modern editorial storefront for curated home and lifestyle finds."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
