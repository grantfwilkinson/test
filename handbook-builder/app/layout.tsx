import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Handbook",
  description: "Employee handbook and documentation",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
