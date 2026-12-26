import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Figtree, Yeseva_One } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchModal } from "@/components/SearchModal";
import { QuickViewModal } from "@/components/QuickViewModal";

const yeseva = Yeseva_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yeseva",
});

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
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

export const viewport: Viewport = {
  themeColor: "#2f1549",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${yeseva.variable} ${figtree.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <StoreProvider>
          <Suspense fallback={<div className="h-25 border-b lg:h-28 border-line bg-white" />}>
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
