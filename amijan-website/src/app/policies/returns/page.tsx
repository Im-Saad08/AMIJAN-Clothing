import { PolicyPage, PolicySection } from "@/components/PolicyPage";

export default function ReturnsPolicyPage() {
  return (
    <PolicyPage title="Returns and exchange">
      <p>
        Final return, exchange, and size-swap windows will be published once approved by
        AMIJAN.
      </p>
      <PolicySection title="Size assistance before ordering">
        <p>
          Because our outfits are home-stitched in specific sizes, we encourage parents to
          review our children’s size guide (inches) or confirm measurements on WhatsApp before
          dispatch.
        </p>
      </PolicySection>
      <PolicySection title="Exchange conditions (draft)">
        <p>
          Unworn, unwashed outfits with original tags/packaging may be eligible for size
          exchange (subject to stock availability) within an approved timeframe set by the
          store owner.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
