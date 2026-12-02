import type { Metadata } from "next";
import { LegalPage } from "@/components/site/LegalPage";
import { SITE } from "@/lib/site";
import { DEFECT_FIX_DAYS, REFUND_WORKING_DAYS, REVISION_ROUNDS } from "@/lib/offer";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: "SiteBlitz refund policy: refunds before the build starts, at direction approval and after delivery, and how to request one.",
  alternates: { canonical: "/refunds" },
};

export default function RefundsPage() {
  return (
    <LegalPage title="Refund Policy" updated="December 2026">
      <h2>Before the build starts</h2>
      <p>
        If you cancel before we begin the build (i.e. before the visual direction is shared), any
        advance is refunded in full within {REFUND_WORKING_DAYS} working days.
      </p>
      <h2>Direction approval</h2>
      <p>
        You approve the visual direction before we build. If we can&apos;t land a direction you
        like after the included revision round{REVISION_ROUNDS === 1 ? "" : "s"}, you may cancel and receive a full refund of the
        advance. Simple.
      </p>
      <h2>After delivery</h2>
      <p>
        Once the site is delivered and approved, fees are non-refundable — but we fix any defects
        free within {DEFECT_FIX_DAYS} days, and we don&apos;t disappear after launch.
      </p>
      <h2>How to request</h2>
      <p>
        Message us on WhatsApp {SITE.phone} with your project details. Refunds are processed to the original
        payment method within {REFUND_WORKING_DAYS} working days of approval.
      </p>
    </LegalPage>
  );
}
