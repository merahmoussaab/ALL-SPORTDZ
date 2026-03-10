import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/components/cart/CartContext";

export const metadata: Metadata = {
  title: "ALL-SPORT DZ | Premium Algerian Sports Apparel",
  description: "High-performance sports clothing designed for the Algerian athlete. Elevate your game with ALL-SPORT DZ.",
  icons: {
    icon: "/adidas-rihla-pro-football-ball.png",
  },
};

import { LanguageProvider } from "@/components/i18n/LanguageContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body>
        <LanguageProvider>
          <CartProvider>
            <Navbar />
            <main style={{ minHeight: '100vh', paddingTop: '80px' }}>
              {children}
            </main>
            <Footer />
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
