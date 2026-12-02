import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Hind_Siliguri, Saira } from "next/font/google";
import { SITE_URL } from "@/lib/site-url";
import "./globals.css";
import "./sections.css";
import "./light-sections.css";

const saira = Saira({
  variable: "--font-saira",
  subsets: ["latin"],
  axes: ["wdth"],
  style: ["normal", "italic"],
  display: "swap",
});

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Bengali is only used for the number plate demo: one weight, not preloaded.
const hind = Hind_Siliguri({
  variable: "--font-hind",
  subsets: ["bengali"],
  weight: "600",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Drishti 1.0 · A product of Roboway Technologies",
  description:
    "Drishti 1.0, a product of Roboway Technologies, plugs into the IP cameras you already have and watches them with on-device AI, around the clock. Fire, intrusion, crowds, Bangladeshi number plates, vehicles and faces. No cloud needed.",
  openGraph: {
    title: "Drishti 1.0 · See every risk. In real time.",
    description:
      "A smart CCTV analytics box for garages, parking areas, gates and buildings. On-device AI, no cloud, video never leaves the site.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#070C13",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${saira.variable} ${geist.variable} ${geistMono.variable} ${hind.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
