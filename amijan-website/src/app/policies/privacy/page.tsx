import { PolicyPage, PolicySection } from "@/components/PolicyPage";

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage title="Privacy policy">
      <PolicySection title="Local browser storage">
        <p>
          This prototype stores your shopping bag and wishlist locally in your browser (
          <code>localStorage</code>) for convenience. No personal data is transmitted to a
          backend database from this storefront.
        </p>
      </PolicySection>
      <PolicySection title="WhatsApp inquiries and orders">
        <p>
          When you choose to place an order or send an inquiry via WhatsApp, your message and
          any delivery details you enter are shared directly with AMIJAN via WhatsApp.
        </p>
      </PolicySection>
    </PolicyPage>
  );
}
