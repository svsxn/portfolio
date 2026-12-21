import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ThemeProvider } from "../components/theme/theme-provider";
import { Header } from "../components/layout/header";
import Footer from "../components/layout/footer";

const inter = localFont({
  variable: "--font-inter",
  src: "./fonts/inter-latin-wght-normal.woff2",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://magnucki.vercel.app"),
  title: {
    default: "Sebastian Magnucki | Full-Stack Developer",
    template: "%s | Sebastian Magnucki",
  },
  description:
    "Full-stack developer building performant web applications with Next.js, React, TypeScript, and Supabase.",
  openGraph: {
    title: "Sebastian Magnucki | Full-Stack Developer",
    description:
      "Full-stack developer building performant web applications with Next.js, React, TypeScript, and Supabase.",
    url: "https://magnucki.vercel.app",
    siteName: "Sebastian Magnucki",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sebastian Magnucki | Full-Stack Developer",
    description:
      "Full-stack developer building performant web applications with Next.js, React, TypeScript, and Supabase.",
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
      suppressHydrationWarning
      className={`${inter.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="relative flex min-h-svh flex-col overflow-x-clip">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
