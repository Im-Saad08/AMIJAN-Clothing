import Image from "next/image";

/**
 * The supplied logo has wide white margins, so it is framed to the artwork here
 * and multiplied onto the surface behind it. Use it on white or peach only.
 */
export function Logo({
  className = "h-10 w-auto",
  sizes = "180px",
  preload = false,
}: {
  className?: string;
  sizes?: string;
  preload?: boolean;
}) {
  return (
    <Image
      src="/images/logo_inspo.jpeg"
      alt="AMIJAN"
      width={1600}
      height={800}
      sizes={sizes}
      preload={preload}
      className={`aspect-[2.8] object-cover object-[50%_25%] mix-blend-multiply ${className}`}
    />
  );
}
