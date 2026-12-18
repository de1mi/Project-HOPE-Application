import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "../styles/globals.css";
import { LinkedPartnersProvider } from "../context/LinkedPartnersContext";
import { ThemeAccentProvider } from "../context/ThemeAccentContext";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "ProjectHope — Enrollee Mobile Application Prototype | Vestitude Partners Limited",
  description:
    "Interactive mobile application prototype for ProjectHope (Financing New Beginnings). All 91 Figma nodes across 6 core hubs with dedicated deep-linkable URLs.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-NG"
      suppressHydrationWarning
      className={`${fraunces.variable} ${jakarta.variable}`}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-navy-950 text-neutral-900"
      >
        <LinkedPartnersProvider>
          <ThemeAccentProvider>{children}</ThemeAccentProvider>
        </LinkedPartnersProvider>
      </body>
    </html>
  );
}
