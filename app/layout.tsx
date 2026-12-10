import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import type { ReactNode } from "react";
import { StoreProvider } from "@/context/StoreContext";
import { BrandHeader } from "@/components/BrandHeader";
import { BrandFooter } from "@/components/BrandFooter";
import { CartDrawer } from "@/components/CartDrawer";
import { DemoCheckoutModal } from "@/components/DemoCheckoutModal";
import { QuickViewModal } from "@/components/QuickViewModal";
import { AtelierConcierge } from "@/components/AtelierConcierge";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { STORE } from "@/lib/store";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${STORE.name} — 316L Stainless Steel & Gold Plated Accessories`,
    template: `%s | ${STORE.name}`,
  },
  description: `${STORE.taglineMn}. ${STORE.address} · Утас: ${STORE.phone}.`,
  openGraph: {
    title: STORE.name,
    description: STORE.tagline,
    images: [{ url: STORE.campaignPrimary }],
    type: "website",
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('divineselect-theme');
    var mode = (saved === 'day' || saved === 'night')
      ? saved
      : (new Date().getHours() >= 6 && new Date().getHours() < 19 ? 'day' : 'night');
    document.documentElement.dataset.theme = mode;
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="mn" className={cormorant.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body>
        <StoreProvider>
          <ScrollProgressBar />
          <BrandHeader />
          <main>{children}</main>
          <BrandFooter />
          <CartDrawer />
          <QuickViewModal />
          <DemoCheckoutModal />
          <AtelierConcierge />
        </StoreProvider>
      </body>
    </html>
  );
}
