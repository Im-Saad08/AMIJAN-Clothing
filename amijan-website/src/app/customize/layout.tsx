import type { Metadata } from "next";

// The page itself runs in the browser, so its title has to be set here.
export const metadata: Metadata = { title: "Customize an outfit" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
