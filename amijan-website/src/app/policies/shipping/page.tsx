import type { Metadata } from "next";
import { formatPkr } from "@/data/products";
import { SITE_CONFIG } from "@/data/site-config";
import { PolicyFact, PolicyPage } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Delivery" };

export default function ShippingPolicyPage() {
  const { shipping } = SITE_CONFIG;

  return (
    <PolicyPage title="Delivery">
      <PolicyFact label="Where">{shipping.serviceAreas}</PolicyFact>
      <PolicyFact
        label="Cost (draft)"
        note={`Free from ${formatPkr(shipping.freeShippingThresholdPkr)}`}
      >
        {formatPkr(shipping.flatRatePkr)}
      </PolicyFact>
      <PolicyFact label="Time">{shipping.estimatedDays}</PolicyFact>
      {shipping.codEnabled && (
        <PolicyFact label="Payment" note="No online payment yet">
          Cash on delivery
        </PolicyFact>
      )}
      <PolicyFact label="Orders">Confirmed on WhatsApp</PolicyFact>
    </PolicyPage>
  );
}
