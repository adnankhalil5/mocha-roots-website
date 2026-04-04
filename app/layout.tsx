import type { Metadata } from "next";
import localFont from "next/font/local";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import { LanguageProvider } from "@/components/LanguageProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import ClientWrapper from "@/components/ClientWrapper";

// Google Font for English
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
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
  description: "The UAE's first specialty concept defined by the source. A homegrown Dubai brand that owns the journey—from mountain coffee estates to a Downtown flagship.",
  icons: {
    icon: "/logofav.png",
    apple: "/logofav.png",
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
        suppressHydrationWarning
        className={`${plusJakarta.variable} ${playfair.variable} ${customFont.variable} font-sans antialiased selection:bg-[#8B4513] selection:text-white`}
      >
        <ThemeProvider>
          <LanguageProvider>
            <ClientWrapper>
              <SmoothScroll navbar={<Navbar />}>
                {children}
              </SmoothScroll>
            </ClientWrapper>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
