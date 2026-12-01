import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { ProductProvider } from "./context/ProductContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ShipYard",
  description: "Shop everyday tech and accessories",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="navbar">
          <nav className="navbar-content" style={{ justifyContent: "center" }}>
            <Link className="navbar-brand" href="/">
              ShipYard
            </Link>
          </nav>
        </header>
        <ProductProvider>{children}</ProductProvider>
      </body>
    </html>
  );
}
