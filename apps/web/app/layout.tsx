import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Seat Guru — Find Your Perfect Seat First",
  description: "Search flights by seat preference. Pick your seat, then book.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white">{children}</body>
    </html>
  );
}
