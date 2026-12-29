import { ViewTransition } from "react";

/** How wide an outfit's photo is in the shop grid, in the browser's `sizes` form. */
export const TILE_SIZES = "(min-width: 1024px) 30vw, 46vw";

/**
 * Carries an outfit's main photo between a list and its own page: tap a tile and the same
 * picture grows into place, go back and it returns to its tile. Give each outfit one of these
 * per page, or the browser cannot tell which of them is moving. Without an `id` it stays put.
 */
export function OutfitPhoto({ id, children }: { id?: string; children: React.ReactNode }) {
  const photo = <span className="absolute inset-0 block overflow-hidden">{children}</span>;
  if (!id) return photo;
  return (
    <ViewTransition name={`outfit-${id}`} share="outfit" default="none">
      {photo}
    </ViewTransition>
  );
}
