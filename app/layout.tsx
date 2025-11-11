
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Music School Enterprise",
  description: "Прво рок музичко училиште во Македонија — Enterprise",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mk">
      <body>{children}</body>
    </html>
  );
}
