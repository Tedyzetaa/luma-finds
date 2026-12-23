import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luma Finds",
  description: "Printable planners, wall art, wallpaper and posters, curated by Luma Finds."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
