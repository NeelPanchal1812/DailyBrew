import type { Metadata } from "next";
import { Sora, DM_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import Navbar from "@/components/Navbar";
import OfferBanner from "@/components/OfferBanner";

const display = Sora({ subsets: ["latin"], variable: "--font-display", display: "swap", weight: ["400", "500", "600", "700", "800"] });
const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap", weight: ["400", "500", "600", "700"] });
const ritual = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-ritual", display: "swap", weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  title: "Daily Brew | The art of a better cold brew",
  description: "Discover beautifully slow-steeped cold brew coffee. Bold flavour, beautifully chilled.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${ritual.variable}`}>
      <body>
        <Providers>
          <Navbar />
          <OfferBanner />
          <main>{children}</main>
          <footer className="border-t border-slate-200/80 bg-white/60 py-10 text-center text-sm text-slate-500">
            <p className="font-display text-lg font-bold tracking-tight text-slate-800">DAILY BREW<span className="text-sky-300">.</span></p>
            <p className="mt-2">© {new Date().getFullYear()} Daily Brew. Slow-steeped. Cold-finished.</p>
          </footer>
        </Providers>
      </body>
    </html>
  );
}
