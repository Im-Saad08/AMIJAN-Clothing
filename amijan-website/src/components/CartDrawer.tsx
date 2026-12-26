"use client";

import React, { useState } from "react";
import Link from "next/link";
import { X, Plus, Minus, Trash2, Gift, MessageCircle, ShoppingBag, Banknote, CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS, formatPkr, buildWhatsAppUrl } from "@/data/products";
import { SITE_CONFIG } from "@/data/site-config";

export function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateCartQty, removeFromCart, clearCart } =
    useStore();

  const [customerName, setCustomerName] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [orderSent, setOrderSent] = useState(false);

  if (!isCartOpen) return null;

  const detailedItems = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return null;
      // The bag is saved in the browser, so stock may have changed since the item was added.
      const isAvailable =
        product.inStock &&
        (product.availableSizes.length === 0 ||
          product.availableSizes.includes(item.size));
      const quantity = isAvailable
        ? Math.min(item.quantity, product.quantityInStock)
        : 0;
      return { ...item, product, quantity };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  // Sold-out items stay visible in the bag but are never charged or ordered.
  const orderItems = detailedItems.filter((item) => item.quantity > 0);

  const subtotal = orderItems.reduce(
    (sum, item) => sum + item.product.pricePkr * item.quantity,
    0
  );

  const qualifiesFreeShipping =
    subtotal >= SITE_CONFIG.shipping.freeShippingThresholdPkr;
  const shippingCost =
    orderItems.length === 0
      ? 0
      : qualifiesFreeShipping
      ? 0
      : SITE_CONFIG.shipping.flatRatePkr;
  const total = subtotal + shippingCost;

  const lines = orderItems.map(
    (item, idx) =>
      `${idx + 1}. ${item.product.name} — Size ${item.size} × ${item.quantity} (${formatPkr(
        item.product.pricePkr * item.quantity
      )})`
  );

  const whatsappMessage = [
    "Assalam-o-Alaikum AMIJAN! I would like to place an order:",
    "",
    ...lines,
    "",
    `Subtotal: ${formatPkr(subtotal)}`,
    `Shipping (Draft estimate): ${shippingCost === 0 ? "Free" : formatPkr(shippingCost)}`,
    `Estimated Total: ${formatPkr(total)}`,
    SITE_CONFIG.mysteryGift.enabled ? "Mystery Gift: Included (Complimentary)" : null,
    SITE_CONFIG.shipping.codEnabled ? "Payment Method: Cash on Delivery (COD)" : null,
    customerName ? `Name: ${customerName}` : null,
    customerCity ? `City: ${customerCity}` : null,
    customerAddress ? `Address: ${customerAddress}` : null,
  ]
    // null = line not needed; "" = intentional blank line
    .filter((line) => line !== null)
    .join("\n");

  const whatsappOrderUrl = buildWhatsAppUrl(
    SITE_CONFIG.whatsappNumber,
    whatsappMessage
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#2F2730]/35 backdrop-blur-xs"
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <aside
        aria-label="Shopping Bag"
        className="relative z-10 w-full max-w-md bg-[#FDFBF7] h-full flex flex-col shadow-2xl border-l border-[#EAE1D7]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#EAE1D7] bg-white">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#8A6AA4]" />
            <h2 className="font-serif-brand text-xl font-semibold text-[#2F2730]">
              Your Shopping Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            className="p-2 rounded-full hover:bg-[#F7F2EB] text-[#4D424E]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {detailedItems.length === 0 ? (
            <div className="text-center py-14 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#EFEAF6] flex items-center justify-center text-[#8A6AA4]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <p className="font-serif-brand text-xl text-[#2F2730]">
                Your bag is currently empty
              </p>
              <p className="text-sm text-[#665B68]">
                Explore our home-stitched Khaddar outfits for little girls.
              </p>
              <Link
                href="/shop"
                onClick={() => setIsCartOpen(false)}
                className="inline-block px-5 py-2.5 rounded-full bg-[#8A6AA4] text-white text-sm font-medium hover:bg-[#775890] transition-colors"
              >
                Shop the Collection
              </Link>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {detailedItems.map(({ product, size, quantity }) => (
                  <div
                    key={`${product.id}-${size}`}
                    className="flex gap-3 p-3 rounded-xl bg-white border border-[#EAE1D7]"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-20 h-24 object-cover object-top rounded-lg bg-[#F7F2EB] shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={() => setIsCartOpen(false)}
                            className="font-serif-brand text-base font-semibold text-[#2F2730] hover:text-[#8A6AA4] line-clamp-1"
                          >
                            {product.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id, size)}
                            aria-label="Remove item"
                            className="text-[#665B68] hover:text-[#EB6B73]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#665B68]">Size {size} · {product.fabric}</p>
                      </div>

                      {quantity === 0 ? (
                        <p className="mt-2 text-xs font-medium text-[#9E3B44]">
                          Sold out in size {size} — not included in your order
                        </p>
                      ) : (
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center gap-2">
                            <div className="inline-flex items-center border border-[#EAE1D7] rounded-lg bg-[#FDFBF7]">
                              <button
                                type="button"
                                onClick={() => updateCartQty(product.id, size, quantity - 1)}
                                aria-label="Decrease quantity"
                                className="p-1.5 text-[#4D424E] hover:text-[#8A6AA4]"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2.5 text-xs font-medium">{quantity}</span>
                              <button
                                type="button"
                                disabled={quantity >= product.quantityInStock}
                                onClick={() => updateCartQty(product.id, size, quantity + 1)}
                                aria-label="Increase quantity"
                                title={
                                  quantity >= product.quantityInStock
                                    ? `Only ${product.quantityInStock} ready piece in stock`
                                    : "Increase quantity"
                                }
                                className="p-1.5 text-[#4D424E] hover:text-[#8A6AA4] disabled:opacity-35 disabled:cursor-not-allowed"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                            {product.quantityInStock === 1 && (
                              <span className="text-[11px] text-[#8A4D2A]">Only 1 piece</span>
                            )}
                          </div>

                          <span className="text-sm font-semibold text-[#2F2730]">
                            {formatPkr(product.pricePkr * quantity)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Mystery Gift Notice */}
              {SITE_CONFIG.mysteryGift.enabled && orderItems.length > 0 && (
                <div className="p-3.5 rounded-xl bg-gradient-to-r from-[#EFEAF6] to-[#FCE8DD] border border-[#EAE1D7] flex items-start gap-3">
                  <Gift className="w-5 h-5 text-[#EB6B73] shrink-0 mt-0.5" />
                  <div className="text-xs text-[#4D424E] leading-relaxed">
                    <p className="font-semibold text-[#2F2730]">
                      Complimentary Mystery Gift Included (PKR 0)
                    </p>
                    <p>{SITE_CONFIG.mysteryGift.cartNote}</p>
                  </div>
                </div>
              )}

              {/* Optional Delivery Details for WhatsApp Checkout */}
              {orderItems.length > 0 && (
                <div className="p-3.5 rounded-xl bg-white border border-[#EAE1D7] space-y-2.5">
                  <p className="text-xs font-semibold text-[#2F2730]">
                    Delivery Details (Optional — pre-fills WhatsApp order)
                  </p>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#EAE1D7] bg-[#FDFBF7] focus:outline-none focus:border-[#8A6AA4]"
                  />
                  <input
                    type="text"
                    placeholder="City (e.g. Lahore, Karachi, Islamabad)"
                    value={customerCity}
                    onChange={(e) => setCustomerCity(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#EAE1D7] bg-[#FDFBF7] focus:outline-none focus:border-[#8A6AA4]"
                  />
                  <input
                    type="text"
                    placeholder="Street Address"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-[#EAE1D7] bg-[#FDFBF7] focus:outline-none focus:border-[#8A6AA4]"
                  />
                </div>
              )}
            </>
          )}
        </div>

        {/* Footer Totals & WhatsApp Checkout */}
        {detailedItems.length > 0 && (
          <div className="border-t border-[#EAE1D7] bg-white px-5 py-4 space-y-3">
            {orderItems.length > 0 ? (
              <>
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#665B68]">
                    <span>Subtotal</span>
                    <span>{formatPkr(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#665B68]">
                    <span>Shipping (Draft estimate)</span>
                    <span>{shippingCost === 0 ? "Free" : formatPkr(shippingCost)}</span>
                  </div>
                  {SITE_CONFIG.shipping.codEnabled && (
                    <div className="flex justify-between items-center text-xs text-[#2F5E44] bg-[#E3F2EC]/65 px-2.5 py-1.5 rounded-lg">
                      <span className="inline-flex items-center gap-1.5 font-medium">
                        <Banknote className="w-3.5 h-3.5" />
                        <span>Cash on Delivery (COD) available</span>
                      </span>
                      <span>Pakistan-wide</span>
                    </div>
                  )}
                  <div className="flex justify-between font-semibold text-base text-[#2F2730] pt-1.5 border-t border-dashed border-[#EAE1D7]">
                    <span>Estimated Total</span>
                    <span>{formatPkr(total)}</span>
                  </div>
                </div>

                <a
                  href={whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOrderSent(true)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#6BB36B] text-white text-sm font-semibold hover:bg-[#599d59] transition-colors shadow-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order via WhatsApp</span>
                </a>
              </>
            ) : (
              <p className="text-sm text-[#665B68]">
                Everything in your bag has sold out.{" "}
                <Link
                  href="/shop"
                  onClick={() => setIsCartOpen(false)}
                  className="font-medium text-[#8A6AA4] underline"
                >
                  See what’s in stock
                </Link>
              </p>
            )}

            {orderSent && (
              <div className="flex items-start gap-2 text-xs text-[#2F5E44] bg-[#E3F2EC]/70 px-3 py-2 rounded-lg">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  WhatsApp is opening with your order summary — please tap <strong>Send</strong> in the chat to confirm with AMIJAN.
                </span>
              </div>
            )}

            <div className="flex items-center justify-between text-xs text-[#665B68]">
              <span>Prices & shipping are editable drafts.</span>
              <button
                type="button"
                onClick={() => {
                  clearCart();
                  setOrderSent(false);
                }}
                className="underline hover:text-[#EB6B73]"
              >
                Clear bag
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
