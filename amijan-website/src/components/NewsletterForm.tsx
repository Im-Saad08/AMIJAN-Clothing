"use client";

import { useState } from "react";
import { Check } from "lucide-react";

/** A preview: it thanks the visitor but sends and stores nothing. See HANDOVER.md. */
export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <>
      <label htmlFor="newsletter-email" className="block font-display text-lg leading-snug">
        New arrivals by email (preview)
      </label>
      {subscribed ? (
        <p role="status" className="mt-4 flex items-start gap-2 text-[0.9375rem]">
          <Check className="mt-0.5 size-5 shrink-0" aria-hidden />
          Thank you! (Preview only, nothing was sent.)
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
          <input
            id="newsletter-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            className="field min-w-0 flex-1"
          />
          <button type="submit" className="btn btn-primary shrink-0">
            Join
          </button>
        </form>
      )}
    </>
  );
}
