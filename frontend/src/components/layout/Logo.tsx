import Link from "next/link";

/** Isotipo + wordmark de Quantia (SVG tomado del diseño en design/stitch). */
export function Logo({
  size = 32,
  href = "/",
  showWordmark = true,
}: {
  size?: number;
  href?: string;
  showWordmark?: boolean;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-md rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
      aria-label="Quantia — Ir al inicio"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill="#CCFBF1" />
        <path
          d="M10 24C10 16.5 16 11 26 11C26 20 20.5 26 13 26C11.8 26 10.8 25.3 10 24Z"
          fill="#0F766E"
        />
        <path
          d="M13 22L17.5 17.5L20.5 20L25 14.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showWordmark ? (
        <span className="font-headline text-h3 font-bold text-ink tracking-tight">Quantia</span>
      ) : null}
    </Link>
  );
}
