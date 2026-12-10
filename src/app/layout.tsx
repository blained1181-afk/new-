import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/soft.css";
import "@fontsource-variable/figtree";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

const base =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: {
    default: "Giants Cup Wilderness Reserve | Fly fishing and cottages in the Southern Drakensberg",
    template: "%s | Giants Cup Wilderness Reserve",
  },
  description:
    "Wild-trout fly fishing, hiking and private cottages and cabins beside the uKhahlamba Drakensberg World Heritage Site, near Underberg, KwaZulu-Natal.",
  openGraph: {
    type: "website",
    siteName: "Giants Cup Wilderness Reserve",
    images: [{ url: "/images/gallery/g9.webp", width: 1600, height: 1005 }],
  },
};

export const viewport: Viewport = { themeColor: "#e0d0b9" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-ZA" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="sr-only" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
