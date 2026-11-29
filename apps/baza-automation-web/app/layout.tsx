import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Baza Automation",
  description: "Research, SEO, content and publishing workspace for Baza brands."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
