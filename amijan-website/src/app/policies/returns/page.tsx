import type { Metadata } from "next";
import { PolicyPage, PolicySection } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Returns" };

export default function ReturnsPolicyPage() {
  return (
    <PolicyPage title="Returns">
      <PolicySection title="Before you order">
        <p>Check the size guide, or confirm her measurements with us on WhatsApp.</p>
      </PolicySection>
      <PolicySection title="Exchanges (draft)">
        <p>
          Unworn, unwashed outfits with their original tags and packaging may be exchanged
          for another size if it is in stock. The time limit is still to be set.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
