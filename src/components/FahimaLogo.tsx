import { cn } from "@/lib/cn";

type Props = {
  className?: string;
  /** When true, render only the compact mark (just "F" in a thin frame). */
  markOnly?: boolean;
  outline?: boolean;
};

/**
 * Fahima Fitness wordmark — typographic, set in Anton.
 * The mark-only variant renders an "F" inside a thin square frame, in the
 * brand rose. Used in the Nav and Footer.
 */
export function FahimaLogo({ className, markOnly, outline }: Props) {
  const fill = outline ? "none" : "currentColor";
  const stroke = outline ? "currentColor" : "none";

  if (markOnly) {
    return (
      <svg
        viewBox="0 0 100 100"
        className={cn("h-auto w-auto", className)}
        aria-label="Fahima Fitness"
      >
        <rect
          x="3"
          y="3"
          width="94"
          height="94"
          fill="none"
          stroke="var(--color-rose)"
          strokeWidth={outline ? 3 : 4}
        />
        <text
          x="50"
          y="78"
          textAnchor="middle"
          fontFamily="var(--font-anton), 'Anton', sans-serif"
          fontSize="74"
          fontWeight="400"
          letterSpacing="-2"
          fill={fill}
          stroke={stroke}
          strokeWidth={outline ? 1.2 : 0}
        >
          F
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 100"
      className={cn("h-auto w-auto", className)}
      aria-label="FAHIMA FITNESS"
    >
      <rect
        x="3"
        y="3"
        width="94"
        height="94"
        fill="none"
        stroke="var(--color-rose)"
        strokeWidth={outline ? 3 : 4}
      />
      <text
        x="50"
        y="78"
        textAnchor="middle"
        fontFamily="var(--font-anton), 'Anton', sans-serif"
        fontSize="74"
        fontWeight="400"
        letterSpacing="-2"
        fill="var(--color-rose)"
        stroke={stroke}
        strokeWidth={outline ? 1.2 : 0}
      >
        F
      </text>
      <text
        x="118"
        y="58"
        fontFamily="var(--font-anton), 'Anton', sans-serif"
        fontSize="44"
        letterSpacing="4"
        fill={fill}
        stroke={stroke}
        strokeWidth={outline ? 1 : 0}
      >
        FAHIMA
      </text>
      <text
        x="118"
        y="85"
        fontFamily="var(--font-jetbrains), monospace"
        fontSize="11"
        letterSpacing="6"
        fill={fill}
        opacity="0.6"
      >
        FITNESS · AJMAN
      </text>
    </svg>
  );
}
