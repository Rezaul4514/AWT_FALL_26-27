import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIUB Course Registration",
  description: "A simple online course registration system for AIUB students.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
