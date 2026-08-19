import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata: Metadata = {
  title: "Travel Explorer",
  description: "Explore beautiful travel destinations and packages",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <Navbar />

        <main>{children}</main>

        <footer className="mt-10 bg-gray-900 px-5 py-6 text-center text-white">
          <p>© 2026 Travel Explorer. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}