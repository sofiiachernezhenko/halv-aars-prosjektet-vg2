import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "flag-icons/css/flag-icons.min.css";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Footer from "@/components/Footer";
import { locales, type Locale } from "./dictionary";
import { lang } from "next/root-params";
import { buttonVariants } from "@/components/ui/button";

const localeLabels: Record<Locale, ReactNode> = {
  no: (
    <span className="inline-flex items-center gap-2">
      <span className="fi fi-no" aria-hidden="true" />
      Norwegian
    </span>
  ),
  en: (
    <span className="inline-flex items-center gap-2">
      <span className="fi fi-gb" aria-hidden="true" />
      English
    </span>
  ),
  ua: (
    <span className="inline-flex items-center gap-2">
      <span className="fi fi-ua" aria-hidden="true" />
      Українська
    </span>
  ),
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SoFiks",
  description: "Learning platform for IM students",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const currentLang = await lang();

  return (
    <html
      lang={currentLang}
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
      )}
    >
      <body>
        <nav
          aria-label="Logo and language"
          className="flex place-items-center justify-between p-4"
        >
          <div className="pr-3 text-5xl font-bold text-[#F8F5FF]">SoFiks</div>
          <details className="relative">
            <summary
              className={cn(
                buttonVariants({ variant: null }),
                "list-none [&::-webkit-details-marker]:hidden",
              )}
            >
              <img
                src="/lucide-settings.svg"
                alt="Options"
                className="brightness-0 invert"
              />
            </summary>
            <div className="absolute right-0 z-50 mt-2 min-w-48 rounded-2xl bg-popover p-1 text-popover-foreground shadow-2xl ring-1 ring-foreground/5">
              <p className="px-3 py-2.5 text-xs text-muted-foreground">
                Language
              </p>
              {locales.map((locale) => (
                <Link
                  key={locale}
                  href={`/${locale}`}
                  aria-current={currentLang === locale ? "page" : undefined}
                  className="flex items-center rounded-xl px-3 py-2 text-sm outline-none hover:bg-accent focus:bg-accent"
                >
                  {localeLabels[locale]}
                </Link>
              ))}
            </div>
          </details>
        </nav>
        {children}
        <Footer />
      </body>
    </html>
  );
}
