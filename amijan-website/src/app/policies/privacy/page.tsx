import type { Metadata } from "next";
import { PolicyPage, PolicySection } from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage title="Privacy">
      <PolicySection title="On this site">
        <p>
          Your bag and wishlist are saved only in your browser. This site sends no personal
          data to a database.
        </p>
      </PolicySection>
      <PolicySection title="On WhatsApp">
        <p>Messages and delivery details you send go directly to AMIJAN on WhatsApp.</p>
      </PolicySection>
    </PolicyPage>
  );
}
