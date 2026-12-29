
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shane Adams | Senior QA Engineer",
  description:
    "Shane Adams — Senior QA Engineer specializing in automation testing, API testing, software quality engineering, and AI-driven QA.",
  keywords: [
    "Shane Adams",
    "Senior QA Engineer",
    "Automation Testing",
    "Quality Engineering",
    "API Testing",
    "Software Testing",
  ],
  authors: [{ name: "Shane Adams" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
