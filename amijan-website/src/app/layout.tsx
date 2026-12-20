import type { Metadata } from "next";
import { Suspense } from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchModal } from "@/components/SearchModal";
import { QuickViewModal } from "@/components/QuickViewModal";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "AMIJAN | Little Girls’ Home-Stitched Ethnic Wear",
  description:
    "Home stitched, with a mother’s love. Premium home-stitched Khaddar ethnic wear for little girls in Pakistan.",
  openGraph: {
    title: "AMIJAN | Little Girls’ Home-Stitched Ethnic Wear",
    description:
      "Home stitched, with a mother’s love. Handmade ethnic wear for little girls in Pakistan — with a little surprise gift in every parcel.",
    type: "website",
    locale: "en_PK",
    siteName: "AMIJAN",
    images: [
      {
        url: "/images/logo_inspo.jpeg",
        alt: "AMIJAN Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AMIJAN | Little Girls’ Home-Stitched Ethnic Wear",
    description:
      "Home stitched, with a mother’s love. Handmade ethnic wear for little girls in Pakistan.",
    images: ["/images/logo_inspo.jpeg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FDFBF7] text-[#2F2730]">
        <StoreProvider>
          <Suspense fallback={<div className="h-24 bg-[#FDFBF7] border-b border-[#EAE1D7]" />}>
            <Navbar />
          </Suspense>
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchModal />
          <QuickViewModal />
        </StoreProvider>
      </body>
    </html>
  );
}
