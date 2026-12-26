import Image from "next/image";

/**
 * The supplied logo has wide white margins, so it is framed to the artwork here
 * and multiplied onto the surface behind it. Use it on white or pale plum only.
 */
export function Logo({
  className = "h-10",
  preload = false,
}: {
  className?: string;
  preload?: boolean;
}) {
  return (
    <Image
      src="/images/logo_inspo.jpeg"
      alt="AMIJAN"
      width={1600}
      height={800}
      sizes="180px"
      preload={preload}
      className={`aspect-[2.8] w-auto object-cover object-[50%_25%] mix-blend-multiply ${className}`}
    />
  );
}
