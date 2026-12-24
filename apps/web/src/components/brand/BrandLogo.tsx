import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

const LOGO_PATH = "/logo-light.png";

type Size = "md" | "lg";
type Variant = "full" | "header";

const sizeClasses: Record<Size, string> = {
  md: "h-11 w-auto sm:h-12",
  lg: "h-12 w-auto sm:h-14",
};

const headerSizeClasses =
  "block h-10 w-auto max-h-10 object-contain object-[left_center] sm:h-11 sm:max-h-11";

const sizeDimensions: Record<Size, { width: number; height: number }> = {
  md: { width: 220, height: 56 },
  lg: { width: 260, height: 66 },
};

/** Matches /logo.png (1856×474) for correct aspect ratio and centering */
const headerDimensions = { width: 1856, height: 474 };

type Props = {
  className?: string;
  showTagline?: boolean;
  size?: Size;
  variant?: Variant;
  onDark?: boolean;
};

export function BrandLogo({
  className = "",
  showTagline = false,
  size = "md",
  variant = "full",
  onDark = false,
}: Props) {
  const isHeader = variant === "header";
  const dimensions = isHeader ? headerDimensions : sizeDimensions[size];
  const imageClass = isHeader
    ? `${headerSizeClasses} max-w-[220px] sm:max-w-[250px]`
    : `${sizeClasses[size]} max-w-[240px] object-contain object-left sm:max-w-[280px]`;

  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-center ${isHeader ? "header-brand-logo h-10 leading-none sm:h-11" : "gap-3"} ${className}`}
    >
      {onDark ? (
        <Image
          src="/logo.png"
          alt={siteConfig.name}
          width={dimensions.width}
          height={dimensions.height}
          className={imageClass}
          priority
        />
      ) : (
        <>
          <Image
            src={LOGO_PATH}
            alt={siteConfig.name}
            width={dimensions.width}
            height={dimensions.height}
            className={`theme-light-only ${imageClass}`}
            priority
          />
          <Image
            src="/logo.png"
            alt=""
            aria-hidden
            width={dimensions.width}
            height={dimensions.height}
            className={`theme-dark-only ${imageClass}`}
          />
        </>
      )}
      {showTagline && variant === "full" && (
        <span className="hidden text-[10px] font-semibold tracking-[0.2em] text-zinc-500 lg:block">
          {siteConfig.tagline}
        </span>
      )}
    </Link>
  );
}
