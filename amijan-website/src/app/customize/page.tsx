"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageCircle, Upload, X } from "lucide-react";
import { ALL_STANDARD_SIZES, SITE_CONFIG } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/data/products";
import { PageHeader } from "@/components/PageHeader";
import { SizeGuideTable } from "@/components/SizeGuideTable";

function ChoiceField<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div role="group" aria-label={label}>
      <p className="mb-2 font-semibold">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className="choice"
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}

function TextField({
  label,
  value,
  onChange,
  ...input
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "value" | "onChange">) {
  return (
    <label className="block">
      <span className="mb-2 block font-semibold">{label}</span>
      <input
        type="text"
        {...input}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="field"
      />
    </label>
  );
}

export default function CustomizePage() {
  const [parentName, setParentName] = useState("");
  const [city, setCity] = useState("");
  const [childAge, setChildAge] = useState("");
  const [occasion, setOccasion] = useState<"Casual" | "Formal">("Casual");
  const [season, setSeason] = useState<"Winter" | "Summer">("Winter");
  const [craft, setCraft] = useState<"Printed (Home-Stitched)" | "Hand-Embroidered">(
    "Printed (Home-Stitched)"
  );
  const [baseSize, setBaseSize] = useState("Custom");
  const [trouserLen, setTrouserLen] = useState("");
  const [shirtLen, setShirtLen] = useState("");
  const [chestWidth, setChestWidth] = useState("");
  const [sleevesLen, setSleevesLen] = useState("");
  const [notes, setNotes] = useState("");
  const [refImages, setRefImages] = useState<{ name: string; preview: string }[]>([]);
  const refImagesRef = useRef(refImages);

  useEffect(() => {
    refImagesRef.current = refImages;
  }, [refImages]);

  useEffect(() => {
    return () => {
      refImagesRef.current.forEach((img) => URL.revokeObjectURL(img.preview));
    };
  }, []);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 4 - refImages.length);
    const mapped = files.map((file) => ({
      name: file.name,
      preview: URL.createObjectURL(file),
    }));
    setRefImages((prev) => [...prev, ...mapped].slice(0, 4));
  };

  const removeImage = (idx: number) => {
    setRefImages((prev) => {
      const target = prev[idx];
      if (target) URL.revokeObjectURL(target.preview);
      return prev.filter((_, i) => i !== idx);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const lines = [
      "Assalam-o-Alaikum AMIJAN! I would like to request a CUSTOM-STITCHED outfit for my little girl:",
      "",
      `• Parent Name: ${parentName || "Not specified"}`,
      city ? `• City: ${city}` : null,
      childAge ? `• Child Age: ${childAge}` : null,
      `• Category: ${occasion} · ${season} · ${craft}`,
      `• Base Size: ${baseSize}`,
      trouserLen ? `• Custom Trouser Length: ${trouserLen}"` : null,
      shirtLen ? `• Custom Shirt Length: ${shirtLen}"` : null,
      chestWidth ? `• Custom Chest: ${chestWidth}"` : null,
      sleevesLen ? `• Custom Sleeves: ${sleevesLen}"` : null,
      notes ? `• Design / Lace / Colour Notes: ${notes}` : null,
      refImages.length > 0
        ? `• Reference Images Selected (${refImages.length}): ${refImages
            .map((r) => r.name)
            .join(", ")} — (I will attach these photos in this WhatsApp chat)`
        : null,
    ]
      // null = line not needed; "" = intentional blank line
      .filter((line) => line !== null)
      .join("\n");

    window.open(
      buildWhatsAppUrl(SITE_CONFIG.whatsappNumber, lines),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const sectionTitle = "font-display text-2xl text-plum-800 sm:text-3xl";

  return (
    <>
      <PageHeader title="Customize an outfit">
        <p>
          Because AMIJAN clothes are stitched by hand at home, we can tailor a little girl’s
          outfit to your exact measurements, fabric preference, or inspiration photos.
        </p>
      </PageHeader>

      <form onSubmit={handleSubmit} className="gutter pb-20">
        <div className="max-w-3xl space-y-14">
          <section className="space-y-5">
            <h2 className={sectionTitle}>You and your child</h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <TextField
                label="Your name"
                required
                autoComplete="name"
                value={parentName}
                onChange={setParentName}
              />
              <TextField
                label="City (optional)"
                autoComplete="address-level2"
                value={city}
                onChange={setCity}
              />
              <TextField
                label="Her age (optional)"
                placeholder="5 years"
                value={childAge}
                onChange={setChildAge}
              />
            </div>
          </section>

          <section className="space-y-5">
            <h2 className={sectionTitle}>The kind of outfit</h2>
            <div className="flex flex-wrap gap-x-10 gap-y-5">
              <ChoiceField
                label="Occasion"
                value={occasion}
                onChange={setOccasion}
                options={[
                  { value: "Casual", label: "Casual" },
                  { value: "Formal", label: "Formal" },
                ]}
              />
              <ChoiceField
                label="Season"
                value={season}
                onChange={setSeason}
                options={[
                  { value: "Winter", label: "Winter" },
                  { value: "Summer", label: "Summer" },
                ]}
              />
              <ChoiceField
                label="Style"
                value={craft}
                onChange={setCraft}
                options={[
                  { value: "Printed (Home-Stitched)", label: "Printed" },
                  { value: "Hand-Embroidered", label: "Hand-embroidered" },
                ]}
              />
            </div>
          </section>

          <section className="space-y-5">
            <h2 className={sectionTitle}>Her size</h2>
            <ChoiceField
              label="Standard size"
              value={baseSize}
              onChange={setBaseSize}
              options={["Custom", ...ALL_STANDARD_SIZES].map((size) => ({
                value: size,
                label: size === "Custom" ? "Custom fit" : size,
              }))}
            />
            <p className="text-muted">
              Add any measurements you know, in inches.{" "}
              <a href="#size-chart" className="text-link">
                See the size chart
              </a>
            </p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <TextField
                label="Trouser length"
                inputMode="decimal"
                placeholder="26"
                value={trouserLen}
                onChange={setTrouserLen}
              />
              <TextField
                label="Shirt length"
                inputMode="decimal"
                placeholder="24"
                value={shirtLen}
                onChange={setShirtLen}
              />
              <TextField
                label="Chest width"
                inputMode="decimal"
                placeholder="14"
                value={chestWidth}
                onChange={setChestWidth}
              />
              <TextField
                label="Sleeves"
                inputMode="decimal"
                placeholder="14"
                value={sleevesLen}
                onChange={setSleevesLen}
              />
            </div>
          </section>

          <section className="space-y-5">
            <h2 className={sectionTitle}>The design</h2>
            <div>
              <label htmlFor="design-notes" className="mb-2 block font-semibold">
                Design notes
              </label>
              <textarea
                id="design-notes"
                rows={5}
                required
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Neckline, lace, colours, or an outfit from our shop you would like in her size"
                className="field"
              />
            </div>

            <div>
              <p className="mb-2 font-semibold">Reference photos (optional, up to 4)</p>
              <label className="flex min-h-28 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-plum-400 p-6 text-center transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-plum-600 hover:bg-plum-50">
                <Upload className="size-5 text-plum-600" aria-hidden />
                <span className="font-medium">Choose photos</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFiles}
                  className="sr-only"
                />
              </label>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                WhatsApp links can’t carry photos. We list the names in your message, and you
                attach the photos when the chat opens.
              </p>

              {refImages.length > 0 && (
                <ul className="mt-4 grid grid-cols-2 gap-1 sm:grid-cols-4">
                  {refImages.map((img, idx) => (
                    <li key={img.preview} className="relative aspect-square bg-plum-100">
                      {/* A local preview of the visitor's own file, so there is nothing to optimise. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img.preview}
                        alt={img.name}
                        className="size-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        aria-label={`Remove ${img.name}`}
                        className="absolute top-1.5 right-1.5 grid size-11 place-items-center rounded-full bg-white transition-colors hover:bg-plum-100"
                      >
                        <X className="size-5" aria-hidden />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <div className="space-y-3">
            <button type="submit" className="btn btn-primary w-full sm:w-auto">
              <MessageCircle className="size-[1.125rem]" aria-hidden />
              Send request on WhatsApp
            </button>
            <p className="max-w-[60ch] text-sm leading-relaxed text-muted">
              Opens WhatsApp with your measurements and notes already written.
              {SITE_CONFIG.whatsappNumber === "123456789" &&
                ` It uses our placeholder number (${SITE_CONFIG.whatsappNumber}) until launch.`}
            </p>
          </div>
        </div>
      </form>

      <section id="size-chart" className="gutter scroll-mt-20 pb-20">
        <h2 className={`${sectionTitle} mb-4`}>Size chart</h2>
        <SizeGuideTable />
      </section>
    </>
  );
}
