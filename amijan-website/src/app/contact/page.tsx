"use client";

import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/data/products";
import { DetailRow } from "@/components/DetailRow";
import { PageHeader } from "@/components/PageHeader";

const SOCIALS = [
  { label: "Instagram", url: SITE_CONFIG.socials.instagram },
  { label: "Facebook", url: SITE_CONFIG.socials.facebook },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const composed = `Assalam-o-Alaikum AMIJAN!\nName: ${name || "Customer"}\nInquiry: ${message}`;
    window.open(
      buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, composed),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <>
      <PageHeader title="Contact" />

      <div className="gutter grid gap-12 pb-20 lg:grid-cols-[3fr_2fr] lg:gap-20">
        <form onSubmit={handleSubmit} className="max-w-2xl space-y-5">
          <div className="space-y-2">
            <label htmlFor="contact-name" className="block font-semibold">
              Your name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="field"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="contact-msg" className="block font-semibold">
              Your question
            </label>
            <textarea
              id="contact-msg"
              rows={6}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="An outfit, a size or an order"
              className="field"
            />
          </div>
          <button type="submit" className="btn btn-primary">
            <MessageCircle className="size-[1.125rem]" aria-hidden />
            Send on WhatsApp
          </button>
        </form>

        <div>
          <h2 className="font-display text-2xl text-orange-deep">AMIJAN</h2>
          <dl className="mt-4 border-t border-line">
            <DetailRow label="Location">{SITE_CONFIG.location}</DetailRow>
            <DetailRow label="WhatsApp">
              <a
                href={buildWhatsAppUrl(
                  SITE_CONFIG.whatsappNumber,
                  "Assalam-o-Alaikum AMIJAN! I have a question about your outfits."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link inline-block"
              >
                {SITE_CONFIG.displayPhone}
              </a>
            </DetailRow>
            <DetailRow label="Email">{SITE_CONFIG.email}</DetailRow>
            {SOCIALS.filter(({ url }) => url).map(({ label, url }) => (
              <DetailRow key={label} label={label}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="text-link">
                  Visit our page
                </a>
              </DetailRow>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}
