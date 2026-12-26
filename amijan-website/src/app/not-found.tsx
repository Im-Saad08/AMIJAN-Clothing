import type { Metadata } from "next";
import Link from "next/link";
import { EmptyState } from "@/components/EmptyState";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <EmptyState title="Page not found" headingAs="h1">
      <Link href="/shop" className="btn btn-primary">
        Shop outfits
      </Link>
    </EmptyState>
  );
}
