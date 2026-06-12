import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/config/site";
import Providers from "./providers";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-display", display: "swap" });

export const metadata = {
  metadataBase: new URL("https://fabirflex.com"),
  title: {
    default: `${COMPANY.name} — Plastic Recycling & Chemical Trading | Morbi`,
    template: `%s — ${COMPANY.name}`,
  },
  description:
    "Fabirflex Industries, Morbi — in-house plastic washing line, recycled PP/BOPP/LD/LLDPE/MLP granules, washed plastic material, food-grade PET products and industrial chemical trading across India.",
  keywords: [
    "plastic recycling Morbi",
    "PP granules",
    "BOPP recycled granules",
    "washed plastic material",
    "PET flex",
    "PET straps",
    "chemical trading",
    "caustic soda",
    "soda ash",
    "Fabirflex Industries",
  ],
  openGraph: {
    title: `${COMPANY.name} — Plastic Recycling & Chemical Trading`,
    description: COMPANY.tagline,
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#00006b",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`}>
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}
