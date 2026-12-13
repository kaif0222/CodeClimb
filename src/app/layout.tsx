import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeClimb — Python, one question at a time",
  description: "Build confidence with Python through focused practice and clear explanations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
