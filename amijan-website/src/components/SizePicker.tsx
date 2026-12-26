"use client";

import Link from "next/link";
import type { Product } from "@/data/products";

interface SizePickerProps {
  product: Product;
  value: string;
  onChange: (size: string) => void;
  /** Called when the visitor leaves for the custom-stitching page. */
  onLeave?: () => void;
}

/** The sizes this outfit was stitched in, and the way to ask for any other. */
export function SizePicker({ product, value, onChange, onLeave }: SizePickerProps) {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div role="group" aria-label="Size" className="flex flex-wrap gap-2">
        {product.availableSizes.map((size) => (
          <button
            key={size}
            type="button"
            disabled={!product.inStock}
            aria-pressed={product.inStock && value === size}
            aria-label={product.inStock ? `Size ${size}` : `Size ${size}, sold out`}
            onClick={() => onChange(size)}
            className="choice px-2"
          >
            {size}
          </button>
        ))}
      </div>
      <Link href="/customize" onClick={onLeave} className="text-link text-[0.9375rem]">
        Another size?
      </Link>
    </div>
  );
}
