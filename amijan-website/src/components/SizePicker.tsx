"use client";

import type { Product } from "@/data/products";
import { ALL_STANDARD_SIZES } from "@/data/site-config";

interface SizePickerProps {
  product: Product;
  value: string;
  onChange: (size: string) => void;
}

/** Every standard size, with the ones not in ready stock crossed out. */
export function SizePicker({ product, value, onChange }: SizePickerProps) {
  return (
    <div role="group" aria-label="Size" className="flex flex-wrap gap-1.5">
      {ALL_STANDARD_SIZES.map((size) => {
        const available = product.inStock && product.availableSizes.includes(size);
        return (
          <button
            key={size}
            type="button"
            disabled={!available}
            aria-pressed={available && value === size}
            aria-label={available ? `Size ${size}` : `Size ${size}, not in ready stock`}
            onClick={() => onChange(size)}
            className="choice px-2"
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}
