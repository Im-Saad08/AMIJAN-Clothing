"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Gift, MessageCircle, Minus, Plus, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS, formatPkr, buildWhatsAppUrl } from "@/data/products";
import { SITE_CONFIG } from "@/data/site-config";
import { Overlay } from "@/components/Overlay";

export function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, updateCartQty, removeFromCart, clearCart } =
    useStore();

  const [customerName, setCustomerName] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [orderSent, setOrderSent] = useState(false);

  const close = () => setIsCartOpen(false);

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
    <Overlay open={isCartOpen} onClose={close} label="Shopping bag" placement="right">
      <div className="flex h-full flex-col">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
          <h2 className="font-display text-2xl text-plum-800">Your bag</h2>
          <button
            type="button"
            onClick={close}
            aria-label="Close shopping bag"
            className="-mr-2.5 grid size-11 place-items-center rounded-full transition-colors hover:bg-plum-100"
          >
            <X className="size-6" aria-hidden />
          </button>
        </div>

        {detailedItems.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 pb-16 text-center">
            <p className="font-display text-3xl text-plum-800">Your bag is empty</p>
            <p className="mt-3 leading-relaxed text-muted">
              Explore our home-stitched Khaddar outfits for little girls.
            </p>
            <Link href="/shop" onClick={close} className="btn btn-primary mt-7">
              Shop all outfits
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto overscroll-contain px-5">
              <ul>
                {detailedItems.map(({ product, size, quantity }) => (
                  <li
                    key={`${product.id}-${size}`}
                    className="flex gap-4 border-b border-line py-5"
                  >
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={close}
                      tabIndex={-1}
                      aria-hidden
                      className="relative block h-32 w-24 shrink-0 bg-plum-100"
                    >
                      <Image
                        src={product.images[0]}
                        alt=""
                        fill
                        sizes="96px"
                        className={`object-cover ${quantity === 0 ? "opacity-50" : ""}`}
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <Link
                        href={`/products/${product.slug}`}
                        onClick={close}
                        className="font-display text-lg leading-tight underline-offset-4 hover:underline"
                      >
                        {product.name}
                      </Link>
                      {quantity === 0 ? (
                        <p className="mt-1 text-sm font-semibold text-berry">
                          Sold out in size {size}. Not included in your order.
                        </p>
                      ) : (
                        <p className="mt-1 text-sm text-muted">
                          Size {size}
                          {product.quantityInStock === 1 && ", only 1 piece"}
                        </p>
                      )}

                      <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                        {quantity > 0 ? (
                          <div className="-ml-2 flex items-center">
                            <button
                              type="button"
                              onClick={() => updateCartQty(product.id, size, quantity - 1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="grid size-11 place-items-center rounded-full transition-colors hover:bg-plum-100"
                            >
                              <Minus className="size-4" aria-hidden />
                            </button>
                            <span className="min-w-6 text-center font-semibold tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              disabled={quantity >= product.quantityInStock}
                              onClick={() => updateCartQty(product.id, size, quantity + 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="grid size-11 place-items-center rounded-full transition-colors hover:bg-plum-100 disabled:bg-transparent disabled:opacity-35"
                            >
                              <Plus className="size-4" aria-hidden />
                            </button>
                          </div>
                        ) : (
                          <span />
                        )}
                        {quantity > 0 && (
                          <span className="font-semibold tabular-nums">
                            {formatPkr(product.pricePkr * quantity)}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(product.id, size)}
                        aria-label={`Remove ${product.name}`}
                        className="-mb-2 flex min-h-9 w-fit items-center text-sm text-muted underline underline-offset-4 hover:text-berry"
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {orderItems.length > 0 && (
                <>
                  <fieldset className="space-y-2.5 py-5">
                    <legend className="mb-3 float-left w-full font-semibold">
                      Delivery details{" "}
                      <span className="font-normal text-muted">(optional)</span>
                    </legend>
                    <input
                      type="text"
                      aria-label="Your name"
                      placeholder="Your name"
                      autoComplete="name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="field clear-both"
                    />
                    <input
                      type="text"
                      aria-label="City"
                      placeholder="City"
                      autoComplete="address-level2"
                      value={customerCity}
                      onChange={(e) => setCustomerCity(e.target.value)}
                      className="field"
                    />
                    <input
                      type="text"
                      aria-label="Street address"
                      placeholder="Street address"
                      autoComplete="street-address"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      className="field"
                    />
                  </fieldset>

                  {SITE_CONFIG.mysteryGift.enabled && (
                    <p className="flex items-start gap-3 pb-6 text-sm leading-relaxed text-muted">
                      <Gift
                        className="mt-0.5 size-5 shrink-0 text-plum-600"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                      {SITE_CONFIG.mysteryGift.cartNote}
                    </p>
                  )}
                </>
              )}
            </div>

            <div className="shrink-0 space-y-3 border-t border-line bg-plum-50 px-5 py-4">
              {orderItems.length > 0 ? (
                <>
                  <dl className="space-y-1.5 text-[0.9375rem] tabular-nums">
                    <div className="flex justify-between text-muted">
                      <dt>Subtotal</dt>
                      <dd>{formatPkr(subtotal)}</dd>
                    </div>
                    <div className="flex justify-between text-muted">
                      <dt>Shipping (draft estimate)</dt>
                      <dd>{shippingCost === 0 ? "Free" : formatPkr(shippingCost)}</dd>
                    </div>
                    <div className="flex justify-between text-lg font-semibold">
                      <dt>Estimated total</dt>
                      <dd>{formatPkr(total)}</dd>
                    </div>
                  </dl>

                  <a
                    href={whatsappOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOrderSent(true)}
                    className="btn btn-primary w-full"
                  >
                    <MessageCircle className="size-[1.125rem]" aria-hidden />
                    Order on WhatsApp
                  </a>
                  {SITE_CONFIG.shipping.codEnabled && (
                    <p className="text-center text-sm text-muted">
                      Cash on delivery across Pakistan
                    </p>
                  )}
                </>
              ) : (
                <p className="leading-relaxed">
                  Everything in your bag has sold out.{" "}
                  <Link href="/shop" onClick={close} className="text-link">
                    See what’s in stock
                  </Link>
                </p>
              )}

              {orderSent && (
                <p role="status" className="flex items-start gap-2 text-sm leading-relaxed">
                  <CheckCircle2
                    className="mt-0.5 size-[1.125rem] shrink-0 text-plum-700"
                    aria-hidden
                  />
                  <span>
                    WhatsApp is opening with your order. Tap <strong>Send</strong> in the
                    chat to confirm it with AMIJAN.
                  </span>
                </p>
              )}

              <div className="flex items-center justify-between text-sm text-muted">
                <span>Prices and shipping are drafts.</span>
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    setOrderSent(false);
                  }}
                  className="min-h-9 underline underline-offset-4 hover:text-berry"
                >
                  Clear bag
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </Overlay>
  );
}
