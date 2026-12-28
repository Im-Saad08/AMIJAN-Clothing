import type { Metadata } from "next";
import { PolicyFact, PolicyPage } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage title="Privacy">
      <PolicyFact label="Bag and wishlist">Saved only in your browser</PolicyFact>
      <PolicyFact label="Your details">Not saved by this site</PolicyFact>
      <PolicyFact label="WhatsApp messages">Go straight to AMIJAN</PolicyFact>
    </PolicyPage>
  );
}
