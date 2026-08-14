import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Modern Expense Tracking - ExpenseFlow",
    template: "%s | ExpenseFlow",
  },
  description:
    "Track your income and expenses effortlessly with powerful insights.",

  openGraph: {
    title: "Modern Expense Tracking - ExpenseFlow",
    description:
      "Track your income and expenses effortlessly with powerful insights.",
    images: [
      {
        url: "/hero.png",
        width: 1200,
        height: 630,
        alt: "ExpenseFlow App Preview",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Modern Expense Tracking - ExpenseFlow",
    description:
      "Track your income and expenses effortlessly with powerful insights.",
    images: ["/hero.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${jakarta.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
