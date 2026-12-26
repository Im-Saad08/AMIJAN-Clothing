import { formatPkr } from "@/data/products";
import { SITE_CONFIG } from "@/data/site-config";
import { PolicyPage, PolicySection } from "@/components/PolicyPage";

export default function ShippingPolicyPage() {
  const { shipping, location } = SITE_CONFIG;

  return (
    <PolicyPage title="Shipping and delivery">
      <PolicySection title="Service area">
        <p>
          {shipping.serviceAreas} (dispatching from {location}).
        </p>
      </PolicySection>
      <PolicySection title="Delivery charges (draft)">
        <p>
          Flat shipping rate: <strong>{formatPkr(shipping.flatRatePkr)}</strong>. Orders from{" "}
          <strong>{formatPkr(shipping.freeShippingThresholdPkr)}</strong> qualify for free
          delivery (subject to final approval).
        </p>
      </PolicySection>
      <PolicySection title="Estimated dispatch and delivery time">
        <p>{shipping.estimatedDays}</p>
      </PolicySection>
      <PolicySection title="Order confirmation">
        <p>
          Currently, orders are placed and confirmed directly via WhatsApp. No online payment
          gateway or automated courier integration is active yet.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
