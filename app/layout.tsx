import type { Metadata } from "next";
import { StudioData } from "@/components/StructuredData";
import { origin } from "@/lib/site";
import { Syne, DM_Sans } from "next/font/google";
import Script from "next/script";
import ThemeProvider from "@/components/ThemeProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Chatbot from "@/components/Chatbot";
import "../app/globals.css";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"
import { GoogleAnalytics } from "@/components/GoogleAnalytics";

const syne = Syne({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-syne",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64 96x96", type: "image/x-icon" },
      { url: "/favicon.png", sizes: "96x96", type: "image/png" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
};

const themeScript = `(function(){try{var s=localStorage.getItem('ndd-theme');if(s==='light'||s==='dark'){document.documentElement.setAttribute('data-theme',s);}else{var d=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark';document.documentElement.setAttribute('data-theme',d);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const gaId = process.env.GA_MEASUREMENT_ID?.trim() ?? "";
  return (
    <html lang="en" className={`${syne.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <body className="grain" suppressHydrationWarning>
        <Script id="theme-init" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: themeScript }} />
        <StudioData />
        <ThemeProvider>
          <SmoothScroll>
            <SpeedInsights />
            <Analytics />
            <GoogleAnalytics measurementId={/^G-[A-Z0-9]{10}$/.test(gaId) ? gaId : ""}>
              {children}
              <Chatbot />
            </GoogleAnalytics>
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
