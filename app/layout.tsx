import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import GlobalLoader from "./components/GlobalLoader";
import SiteAnimations from "./components/SiteAnimations";
import ScrollToTop from "./components/ScrollToTop";
import { Archivo, Inter } from "next/font/google";
import localFont from "next/font/local";

const inter = Inter({ subsets: ["latin"] });
const display = Archivo({ subsets: ["latin"], weight: "900", variable: "--font-display" });
const caps = localFont({
  src: [{ path: "../public/Fonts/caps.woff2", weight: "400", style: "normal" }],
  variable: "--font-caps",
  display: "swap",
});

export const metadata = {
  title: {
    default: "Dental M | Dental Clinic in Tbilisi",
    template: "%s | Dental M"
  },
  description: "Dental implants, cosmetic restorations and digital diagnostics at Dental M in Tbilisi.",
  keywords: ["dental clinic", "dentist", "Tbilisi dentist", "dental implants", "Dental M", "teeth whitening"],
  authors: [{ name: "Dental M Team" }],
  
  // ტაბის აიქონები
  icons: {
    icon: "/button.png", // დარწმუნდი რომ public ფოლდერში გაქვს ეს ფაილი
  },

  // სოციალური ქსელებისთვის (Facebook, Instagram და ა.შ.)
  openGraph: {
    title: "Dental M | Dental Solutions",
    description: "Explore dental care at Dental M in Tbilisi and book your visit.",
    url: "https://dentalm.ge", // შეცვალე შენი რეალური დომენით
    siteName: "Dental M",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} ${caps.variable} ${display.variable} antialiased overflow-x-hidden`}>
        <GlobalLoader />
        <SiteAnimations />
        <Header />
        <main className="min-h-screen bg-white">
          {children}
        </main>
        <Footer />
        <ScrollToTop />
      </body>
    </html>
  );
}
