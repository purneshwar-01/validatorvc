import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Preloader } from "@/components/preloader";
import { ReactiveBackground } from "@/components/reactive-background";
import { TopCornerLamp } from "@/components/top-corner-lamp";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getAssetUrl } from "@/lib/utils";

const bricolage = localFont({
  src: "./fonts/BricolageGrotesque-Variable.woff2",
  variable: "--font-display",
  display: "swap",
});

const dmSans = localFont({
  src: "./fonts/DMSans-Variable.woff2",
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-mono",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    {
      path: "./fonts/InstrumentSerif-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
});

const staticLogo = getAssetUrl("/brand/logo-static.jpg");

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://validatorvc.com"),
  title: "ValidatorVc — The AI Venture Partner | Stop Building In The Dark",
  description:
    "Validate your startup ideas in 60 seconds against 100+ live data sources before writing code. Real competitors, regulatory landmines, and empirical risk analysis by Yashi.",
  keywords: [
    "startup validation",
    "venture capital AI",
    "idea validation",
    "market research agent",
    "startup due diligence",
    "AI startup stress test",
    "founder tools",
  ],
  authors: [{ name: "ValidatorVc Team", url: "https://validatorvc.com" }],
  creator: "ValidatorVc",
  publisher: "ValidatorVc",
  icons: {
    icon: staticLogo,
    shortcut: staticLogo,
    apple: staticLogo,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://validatorvc.com",
    title: "ValidatorVc — The AI Venture Partner | Stop Building In The Dark",
    description:
      "Stress-test your startup ideas against 100+ live data sources before writing a single line of code.",
    siteName: "ValidatorVc",
    images: [
      {
        url: staticLogo,
        width: 800,
        height: 800,
        alt: "ValidatorVc Brand Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ValidatorVc — The AI Venture Partner",
    description: "Stress-test your startup ideas against 100+ live data sources before writing code.",
    images: [staticLogo],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          id="esbuild-name-polyfill"
          dangerouslySetInnerHTML={{
            __html: "var __name = function(e) { return e; }; window.__name = __name;",
          }}
        />
      </head>
      <body 
        suppressHydrationWarning 
        className={`${dmSans.variable} ${bricolage.variable} ${jetbrainsMono.variable} ${instrumentSerif.variable} min-h-screen flex flex-col font-sans antialiased selection:bg-primary/20 selection:text-primary`}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <Preloader />
          <ReactiveBackground />
          <TopCornerLamp />
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
