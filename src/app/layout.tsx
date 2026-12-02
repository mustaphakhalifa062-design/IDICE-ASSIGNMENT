import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "School Portal",
  description: "Secondary school management portal starter",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
