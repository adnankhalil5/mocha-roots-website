import type { Metadata } from "next";
import localFont from "next/font/local";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";

// Google Font for English
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

// Custom Local Fonts (for Arabic)
const customFont = localFont({
  src: [
    {
      path: "./fonts/Light.otf",
      weight: "300",
      style: "normal",
    },
    {
      path: "./fonts/Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-custom",
  display: "swap",
  adjustFontFallback: false, 
});

export const metadata: Metadata = {
  title: "Mokha Roots | From Yemen to Dubai",
  description: "Experience the journey of Mokha Roots coffee from the peaks of Yemen to the heart of Dubai.",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plusJakarta.variable} ${customFont.variable} font-sans antialiased selection:bg-[#C69C6D] selection:text-white`}
      >
        <ThemeProvider>
        <LanguageProvider>
          <SmoothScroll navbar={<Navbar />}>
            {children}
          </SmoothScroll>
        </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
