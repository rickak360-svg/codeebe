import type { Metadata } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Outfit } from "next/font/google";
import { Preloader } from "@/components/layout/Preloader";
import { SiteLayout } from "@/components/layout/SiteLayout";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-family-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const outfit = Outfit({
  variable: "--font-family-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-family-mono",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "Codeebe | Product Studio",
  description:
    "We build SaaS, automation, AI workflows and product platforms with product-first thinking, clean architecture, and launch-ready delivery.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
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
      className={`${bricolage.variable} ${outfit.variable} ${jetbrainsMono.variable} h-full`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("codeebe-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}try{var d=document.documentElement;if(sessionStorage.getItem("codeebe-preloader-seen")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("pl-skip");else{d.classList.add("preloading");setTimeout(function(){d.classList.remove("preloading")},12000)}}catch(e){}`,
          }}
        />
        <noscript>
          <style>{`#site-preloader{display:none!important}`}</style>
        </noscript>
        <link rel="icon" href="/favicon.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/icon.png" type="image/png" sizes="512x512" />
        <link rel="apple-touch-icon" href="/apple-icon.png" sizes="180x180" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-full flex-col bg-[var(--background)] font-[family-name:var(--font-family-body)] text-[var(--foreground)] antialiased">
        <Preloader />
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
