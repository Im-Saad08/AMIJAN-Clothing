"use client";

import React, { useState } from "react";
import { MessageCircle, MapPin, Phone, Mail, Send } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/data/products";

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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="text-xs uppercase tracking-widest text-[#8A6AA4] font-semibold">
          Get in Touch
        </p>
        <h1 className="font-serif-brand text-4xl sm:text-5xl font-semibold text-[#2F2730]">
          Contact Us
        </h1>
        <p className="text-sm text-[#665B68]">
          Have a question about sizing, Khaddar stock, or placing an order? Reach out to us directly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Contact Details */}
        <div className="md:col-span-5 space-y-4">
          <div className="rounded-2xl bg-white border border-[#EAE1D7] p-6 space-y-5">
            <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
              Store Details
            </h2>

            <div className="space-y-4 text-sm text-[#4D424E]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#EB6B73] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#2F2730]">Location</p>
                  <p>{SITE_CONFIG.location}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#6BB36B] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#2F2730]">WhatsApp / Phone</p>
                  <p>{SITE_CONFIG.displayPhone}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#8A6AA4] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#2F2730]">Email</p>
                  <p>{SITE_CONFIG.email}</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-dashed border-[#EAE1D7] space-y-3">
              <p className="text-xs font-semibold text-[#2F2730]">Social Media</p>
              <div className="flex flex-wrap gap-2">
                {SITE_CONFIG.socials.instagram ? (
                  <a
                    href={SITE_CONFIG.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EFEAF6] text-[#6E508A] text-xs font-medium hover:bg-[#e3daf0] transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    <span>Instagram</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EFEAF6] text-[#6E508A] text-xs">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    <span>Instagram: Pending handle</span>
                  </span>
                )}
                {SITE_CONFIG.socials.facebook ? (
                  <a
                    href={SITE_CONFIG.socials.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E3F2EC] text-[#2F5E44] text-xs font-medium hover:bg-[#d2ebdf] transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                    <span>Facebook</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E3F2EC] text-[#2F5E44] text-xs">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                    <span>Facebook: Pending page</span>
                  </span>
                )}
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(
                SITE_CONFIG.whatsappNumber,
                "Assalam-o-Alaikum AMIJAN! I have a question about your outfits."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#6BB36B] text-white text-sm font-semibold hover:bg-[#599d59] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Inquiry Form -> Opens WhatsApp */}
        <div className="md:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl bg-white border border-[#EAE1D7] p-6 sm:p-8 space-y-5"
          >
            <div>
              <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
                Send an Inquiry
              </h2>
              <p className="text-xs text-[#665B68] mt-1">
                {SITE_CONFIG.whatsappNumber === "123456789"
                  ? `Submitting opens a pre-filled WhatsApp message to our placeholder number (${SITE_CONFIG.whatsappNumber}).`
                  : "Submitting opens a pre-filled WhatsApp message directly with AMIJAN."}
              </p>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="text-xs font-semibold text-[#2F2730]">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ayesha Khan"
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#EAE1D7] bg-[#FDFBF7] focus:outline-none focus:border-[#8A6AA4]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-msg" className="text-xs font-semibold text-[#2F2730]">
                Message / Outfit or Size Question
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your question here..."
                className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#EAE1D7] bg-[#FDFBF7] focus:outline-none focus:border-[#8A6AA4]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#8A6AA4] text-white text-sm font-semibold hover:bg-[#775890] transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>Send via WhatsApp</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
