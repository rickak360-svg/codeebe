import Image from "next/image";

type Props = {
  name: string;
  alt: string;
  className?: string;
  priority?: boolean;
  size?: "hero" | "banner" | "card";
};

export function SectionVisual({
  name,
  alt,
  className = "",
  priority = false,
  size = "banner",
}: Props) {
  const imageClass =
    size === "card"
      ? "h-auto w-full object-cover object-center"
      : size === "hero"
        ? "h-auto w-full object-cover object-center"
        : "h-auto w-full object-cover object-center";

  const frameClass =
    size === "card"
      ? "rounded-none border-0 shadow-none"
      : `rounded-[28px] border border-(--c-line)/[0.06] shadow-[0_22px_50px_-28px_rgba(120,72,42,0.35)] ${size === "banner" ? "mx-auto w-full max-w-3xl" : ""}`;

  const sizes =
    size === "card"
      ? "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      : "(min-width: 1024px) 768px, 100vw";

  const width = 1600;
  const height = 900;

  return (
    <figure className={`relative overflow-hidden bg-(--c-surface-img) ${frameClass} ${className}`}>
      <Image
        src={`/sections/${name}-light.webp?v=clay2`}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        priority={priority}
        className={`section-visual-light ${imageClass}`}
      />
      <Image
        src={`/sections/${name}-dark.webp?v=night2`}
        alt=""
        width={width}
        height={height}
        sizes={sizes}
        aria-hidden
        className={`section-visual-dark hidden ${imageClass}`}
      />
    </figure>
  );
}
