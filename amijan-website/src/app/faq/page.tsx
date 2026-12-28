import type { Metadata } from "next";
import { FAQS } from "@/data/site-config";
import { PageHeader } from "@/components/PageHeader";

export const metadata: Metadata = { title: "Questions" };

/** Keep every answer to a sentence or two, so all of them can stay in view. */
export default function FaqPage() {
  return (
    <>
      <PageHeader title="Questions" />

      <dl className="gutter grid gap-x-16 pb-20 md:grid-cols-2 lg:pb-28">
        {FAQS.map((item) => (
          <div key={item.q} className="thread-t pt-7 pb-10 lg:pt-9 lg:pb-14">
            <dt className="font-display text-2xl leading-tight lg:text-3xl">{item.q}</dt>
            <dd className="mt-3 max-w-[34ch] text-lg leading-snug text-muted">{item.a}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
