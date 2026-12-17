import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Montserrat } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { MarianaNav } from "@/components/mariana/mariana-nav";
import { siteUrl } from "@/lib/site-url";
import { SITE_NAME, shareImage } from "@/lib/seo";
import "./globals.css";

/* The client's Typography System: an elegant modern serif with an editorial luxury feel (a Didone, high-contrast serif) as the
   primary face, and a clean, architectural geometric sans (Montserrat) as the secondary one. Serif carries emotion, ritual and
   luxury (headings, statements, names); sans carries instruction, movement and clarity (text, labels, times, buttons).

   TO GO BACK to the earlier primary face (Cormorant Garamond), comment out the Bodoni_Moda block and its import, and
   uncomment the Cormorant block below (and its import). Nothing else needs to change: every serif on the site reads the
   single variable --font-primary-serif (see globals.css). Re-check heading sizes after switching, as the two faces differ in width. */
const primarySerif = Bodoni_Moda({
  variable: "--font-primary-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});

/* import { Cormorant_Garamond } from "next/font/google";
const primarySerif = Cormorant_Garamond({
  variable: "--font-primary-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
}); */

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  // lets pages use relative addresses for their share images and canonical links (see lib/site-url.ts)
  metadataBase: new URL(siteUrl),
  applicationName: SITE_NAME,
  title: {
    default: "EVOA Pilates | Mat & Reformer Pilates Studio in Houston",
    template: "%s | EVOA",
  },
  description:
    "EVOA is a Pilates studio in Houston, Texas, for mat and reformer classes that connect body, mind and soul.",
  // the tab icon: the EVOA letters on a transparent background. The SVG swaps from green to cream when the browser is in dark
  // mode (public/icons/icon.svg); the .ico is the fallback for browsers that ignore SVG icons. The phone home-screen icon is the
  // full logo on cream (public/icons/apple-touch-icon.png).
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icons/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  // the fallback for any address without its own (the "not found" page); each page sets the full set (lib/seo.ts)
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", images: [shareImage()] },
};

/* the colour of the browser's own bar on a phone: the brand sage */
export const viewport: Viewport = { themeColor: "#b9c5b1" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${primarySerif.variable} ${montserrat.variable} h-full antialiased`}>
      <head>
        {/* the home page's entrance (components/intro/intro-context.tsx makes the same decision): when it is going to play (the home page, a new visit or ?intro, no reduced motion), mark the page so CSS covers it from the very first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(location.pathname!=="/"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;var s=0;try{s=sessionStorage.getItem("evoa-intro")}catch(e){}if(!s||new URLSearchParams(location.search).has("intro")){document.documentElement.setAttribute("data-intro","1");history.scrollRestoration="manual"}}catch(e){}})()`,
          }}
        />
      </head>
      {/* suppressHydrationWarning: browser extensions inject attributes (e.g. __processed_…__) onto <body> before React hydrates */}
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-plaster text-ink">
        <MarianaNav />
        <SmoothScrollProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
