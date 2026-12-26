"use client";

import React, { useState, useEffect, useRef } from "react";
import { Sparkles, Upload, X, MessageCircle, Ruler, CheckCircle2 } from "lucide-react";
import { ALL_STANDARD_SIZES, SITE_CONFIG } from "@/data/site-config";
import { buildWhatsAppUrl } from "@/data/products";
import { SizeGuideTable } from "@/components/SizeGuideTable";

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

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EFEAF6] text-[#6E508A] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5 text-[#EB6B73]" />
          <span>Home-Stitched to Your Child’s Fit</span>
        </div>
        <h1 className="font-serif-brand text-4xl sm:text-5xl font-semibold text-[#2F2730]">
          Customize an Outfit
        </h1>
        <p className="text-sm sm:text-base text-[#665B68] leading-relaxed">
          Because AMIJAN clothes are stitched by hand at home, we can tailor a little girl’s outfit to your exact measurements, fabric preference, or inspiration photos.
        </p>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl bg-white border border-[#EAE1D7] p-6 sm:p-10 shadow-2xs space-y-8"
      >
        {/* 1. Parent & Child Info */}
        <div className="space-y-4">
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730] border-b border-dashed border-[#EAE1D7] pb-2">
            1. Parent & Child Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#2F2730]">Your Name *</label>
              <input
                type="text"
                required
                value={parentName}
                onChange={(e) => setParentName(e.target.value)}
                placeholder="e.g. Sara Ahmed"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#EAE1D7] bg-[#FDFBF7] focus:outline-none focus:border-[#8A6AA4]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#2F2730]">City</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g. Lahore"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#EAE1D7] bg-[#FDFBF7] focus:outline-none focus:border-[#8A6AA4]"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#2F2730]">Girl’s Age</label>
              <input
                type="text"
                value={childAge}
                onChange={(e) => setChildAge(e.target.value)}
                placeholder="e.g. 5 years"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-[#EAE1D7] bg-[#FDFBF7] focus:outline-none focus:border-[#8A6AA4]"
              />
            </div>
          </div>
        </div>

        {/* 2. Outfit Style Selection */}
        <div className="space-y-4">
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730] border-b border-dashed border-[#EAE1D7] pb-2">
            2. Choose Occasion, Season & Craft
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#2F2730]">Occasion</label>
              <div className="grid grid-cols-2 gap-2">
                {(["Casual", "Formal"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setOccasion(opt)}
                    className={`py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                      occasion === opt
                        ? "bg-[#8A6AA4] text-white border-[#8A6AA4]"
                        : "bg-[#FDFBF7] text-[#4D424E] border-[#EAE1D7]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#2F2730]">Season</label>
              <div className="grid grid-cols-2 gap-2">
                {(["Winter", "Summer"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSeason(opt)}
                    className={`py-2.5 rounded-xl text-xs font-semibold border transition-colors ${
                      season === opt
                        ? "bg-[#8A6AA4] text-white border-[#8A6AA4]"
                        : "bg-[#FDFBF7] text-[#4D424E] border-[#EAE1D7]"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[#2F2730]">Style / Craft</label>
              <div className="grid grid-cols-2 gap-2">
                {(["Printed (Home-Stitched)", "Hand-Embroidered"] as const).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setCraft(opt)}
                    className={`py-2.5 px-2 rounded-xl text-[11px] font-semibold border transition-colors ${
                      craft === opt
                        ? "bg-[#8A6AA4] text-white border-[#8A6AA4]"
                        : "bg-[#FDFBF7] text-[#4D424E] border-[#EAE1D7]"
                    }`}
                  >
                    {opt === "Printed (Home-Stitched)" ? "Printed" : "Embroidered"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. Measurements */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-dashed border-[#EAE1D7] pb-2">
            <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730]">
              3. Size & Custom Measurements (Inches)
            </h2>
            <span className="inline-flex items-center gap-1 text-xs text-[#8A6AA4]">
              <Ruler className="w-3.5 h-3.5" />
              <span>See chart below</span>
            </span>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#2F2730]">
              Pick a Standard Size or Choose Custom
            </label>
            <div className="flex flex-wrap gap-2">
              {["Custom", ...ALL_STANDARD_SIZES].map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setBaseSize(sz)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    baseSize === sz
                      ? "bg-[#8A6AA4] text-white border-[#8A6AA4]"
                      : "bg-[#FDFBF7] text-[#4D424E] border-[#EAE1D7]"
                  }`}
                >
                  {sz === "Custom" ? "Custom Fit" : `Size ${sz}`}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            <input
              type="text"
              value={trouserLen}
              onChange={(e) => setTrouserLen(e.target.value)}
              placeholder='Trouser Length (e.g. 26")'
              className="px-3.5 py-2.5 text-xs rounded-xl border border-[#EAE1D7] bg-[#FDFBF7] focus:outline-none focus:border-[#8A6AA4]"
            />
            <input
              type="text"
              value={shirtLen}
              onChange={(e) => setShirtLen(e.target.value)}
              placeholder='Shirt Length (e.g. 24")'
              className="px-3.5 py-2.5 text-xs rounded-xl border border-[#EAE1D7] bg-[#FDFBF7] focus:outline-none focus:border-[#8A6AA4]"
            />
            <input
              type="text"
              value={chestWidth}
              onChange={(e) => setChestWidth(e.target.value)}
              placeholder='Chest Width (e.g. 14")'
              className="px-3.5 py-2.5 text-xs rounded-xl border border-[#EAE1D7] bg-[#FDFBF7] focus:outline-none focus:border-[#8A6AA4]"
            />
            <input
              type="text"
              value={sleevesLen}
              onChange={(e) => setSleevesLen(e.target.value)}
              placeholder='Sleeves (e.g. 14")'
              className="px-3.5 py-2.5 text-xs rounded-xl border border-[#EAE1D7] bg-[#FDFBF7] focus:outline-none focus:border-[#8A6AA4]"
            />
          </div>
        </div>

        {/* 4. Design Notes & Reference Photos */}
        <div className="space-y-4">
          <h2 className="font-serif-brand text-2xl font-semibold text-[#2F2730] border-b border-dashed border-[#EAE1D7] pb-2">
            4. Design Notes & Reference Images
          </h2>

          <textarea
            rows={4}
            required
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Describe the design, neckline, lace, colours, or any outfit from our catalogue you'd like stitched in your girl's size..."
            className="w-full px-4 py-3 text-sm rounded-xl border border-[#EAE1D7] bg-[#FDFBF7] focus:outline-none focus:border-[#8A6AA4]"
          />

          <div className="space-y-3">
            <div className="space-y-1">
              <label className="block text-xs font-semibold text-[#2F2730]">
                Attach Reference Pictures (up to 4 photos)
              </label>
              <p className="text-xs text-[#665B68]">
                Note: WhatsApp links can’t upload photos automatically, so your selections are previewed here and listed by name—simply attach them when WhatsApp opens.
              </p>
            </div>
            <label className="flex flex-col items-center justify-center gap-2 p-6 rounded-2xl border-2 border-dashed border-[#D6C8E4] bg-[#FDFBF7] hover:bg-[#EFEAF6]/35 cursor-pointer transition-colors">
              <Upload className="w-5 h-5 text-[#8A6AA4]" />
              <span className="text-xs font-medium text-[#4D424E]">
                Click to select inspiration photos from your phone or computer
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={handleFiles}
                className="hidden"
              />
            </label>

            {refImages.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {refImages.map((img, idx) => (
                  <div
                    key={`${img.name}-${idx}`}
                    className="relative rounded-xl overflow-hidden border border-[#EAE1D7] bg-white aspect-square"
                  >
                    <img
                      src={img.preview}
                      alt={img.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      aria-label="Remove reference image"
                      className="absolute top-1.5 right-1.5 p-1 rounded-full bg-white/90 text-[#EB6B73] shadow-xs"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Submit */}
        <div className="pt-2 space-y-3">
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#6BB36B] text-white text-sm font-semibold hover:bg-[#599d59] transition-colors shadow-xs"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send Custom Request via WhatsApp ({SITE_CONFIG.whatsappNumber})</span>
          </button>

          <div className="flex items-start gap-2 text-xs text-[#665B68]">
            <CheckCircle2 className="w-4 h-4 text-[#6BB36B] shrink-0 mt-0.5" />
            <span>
              Submitting opens WhatsApp with all your measurements and notes pre-filled. If you selected reference photos above, simply attach them in the WhatsApp chat!
            </span>
          </div>
        </div>
      </form>

      {/* Size Chart Reference */}
      <SizeGuideTable />
    </div>
  );
}
