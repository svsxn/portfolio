import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { siteUrl } from "@/data/site";
import { ThemeProvider } from "../components/theme/theme-provider";
import { Header } from "../components/layout/header";
import Footer from "../components/layout/footer";

const inter = localFont({
  variable: "--font-inter",
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
});

const title = "Sebastian Magnucki | Full-Stack Developer";
const description =
  "Explore Sebastian Magnucki’s websites, dashboards and custom web apps built with Next.js, TypeScript and Supabase. Get in touch about freelance work.";
const images = [
  {
    url: "/social.jpg",
    width: 1200,
    height: 630,
    alt: "Sebastian Magnucki, full-stack developer specializing in Next.js and Supabase",
  },
];

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  title: { default: title, template: "%s | Sebastian Magnucki" },
  description,
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Sebastian Magnucki",
    type: "website",
    images,
  },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased motion-safe:scroll-smooth`}
    >
      <body className="min-h-full">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-60 focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="relative flex min-h-svh flex-col overflow-x-clip">
            <Header />
            <main id="main" tabIndex={-1} className="flex-1 scroll-mt-18">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
