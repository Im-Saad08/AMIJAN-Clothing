import type { Metadata } from "next";
import { formatPkr } from "@/data/products";
import { SITE_CONFIG } from "@/data/site-config";
import { PolicyPage, PolicySection } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Shipping" };

export default function ShippingPolicyPage() {
  const { shipping, location } = SITE_CONFIG;

  return (
    <PolicyPage title="Shipping">
      <PolicySection title="Where">
        <p>
          {shipping.serviceAreas}, sent from {location}.
        </p>
      </PolicySection>
      <PolicySection title="Cost (draft)">
        <p>
          <strong>{formatPkr(shipping.flatRatePkr)}</strong>, or free on orders from{" "}
          <strong>{formatPkr(shipping.freeShippingThresholdPkr)}</strong>.
        </p>
      </PolicySection>
      <PolicySection title="Time">
        <p>{shipping.estimatedDays}</p>
      </PolicySection>
      <PolicySection title="Confirming your order">
        <p>Orders are placed and confirmed on WhatsApp. There is no online payment yet.</p>
      </PolicySection>
    </PolicyPage>
  );
}
