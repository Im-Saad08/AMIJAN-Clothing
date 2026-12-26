import type { Metadata } from "next";
import Link from "next/link";
import { PolicyFact, PolicyPage } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Returns" };

export default function ReturnsPolicyPage() {
  return (
    <PolicyPage title="Returns">
      <PolicyFact label="Exchange (draft)" note="If it is in stock">
        For another size
      </PolicyFact>
      <PolicyFact label="Condition" note="With the original tags and packaging">
        Unworn and unwashed
      </PolicyFact>
      <PolicyFact label="Time limit">To be set</PolicyFact>
      <PolicyFact label="Before you order">
        Check the{" "}
        <Link href="/size-guide" className="text-link font-normal">
          size guide
        </Link>
      </PolicyFact>
    </PolicyPage>
  );
}
