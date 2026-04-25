import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "./components/providers/SmoothScrollProvider";

// NOTE: Inter for body text, Playfair Display for display/heading font
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Fresh. - Farm-to-Door Fruit Delivery",
  description:
    "Enjoy the freshness of the best fruits picked straight from the source, delivered to your door every day. Premium, natural, and pesticide-free.",
  keywords: ["fresh fruit", "organic", "delivery", "farm to table", "healthy"],
  openGraph: {
    title: "Fresh. - Farm-to-Door Fruit Delivery",
    description: "Premium fresh fruits delivered to your door daily.",
    type: "website",
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
    shortcut: '/favicon-16x16.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfairDisplay.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-[var(--color-fresh-cream)] antialiased">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
