import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartProvider";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dmsans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

const SITE_URL = "https://vitafresh.co";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "VitaFresh — Suplementos que tu cuerpo reconoce",
    template: "%s · VitaFresh",
  },
  description:
    "Suplementos dietarios y vitamínicos formulados con ingredientes limpios. Tu cuerpo merece lo mejor. Punto.",
  keywords: ["suplementos", "vitaminas", "bienestar", "nutrición", "VitaFresh"],
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "VitaFresh",
    title: "VitaFresh — Suplementos que tu cuerpo reconoce",
    description:
      "Suplementos dietarios y vitamínicos con ingredientes limpios.",
  },
  twitter: {
    card: "summary_large_image",
    title: "VitaFresh",
    description: "Suplementos dietarios y vitamínicos con ingredientes limpios.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#2D6A4F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${jakarta.variable} ${dmSans.variable} ${jetbrains.variable}`}
    >
      <body>
        <CartProvider>
          <a
            href="#contenido"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-vf-green focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-vf-white"
          >
            Saltar al contenido
          </a>
          <Navbar />
          <CartDrawer />
          <div id="contenido" className="min-h-screen">
            {children}
          </div>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}