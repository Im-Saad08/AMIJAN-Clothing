import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/site-config";
import { PageHeader } from "@/components/PageHeader";

export default function FaqPage() {
  return (
    <>
      <PageHeader title="Questions">
        <p>
          Answers about our home-stitched Khaddar outfits, sizing, the mystery gift, and
          WhatsApp ordering.
        </p>
      </PageHeader>

      <div className="gutter pb-20">
        <div className="max-w-3xl border-t border-line">
          {/* Sharing a name means opening one answer closes the last. */}
          {FAQS.map((item, index) => (
            <details
              key={item.q}
              name="faq"
              open={index === 0}
              className="group border-b border-line"
            >
              <summary className="flex list-none items-center justify-between gap-6 py-5 transition-colors hover:text-plum-700 [&::-webkit-details-marker]:hidden">
                <h2 className="font-display text-xl leading-snug">{item.q}</h2>
                <ChevronDown
                  className="size-5 shrink-0 text-plum-600 transition-[rotate] duration-200 group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="max-w-[65ch] pb-6 leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
