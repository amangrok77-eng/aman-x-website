"use client";
import { useId } from "react";

/** Subtle Najdi / Sadu-inspired diamond lattice used as an architectural texture. */
export function NajdiPattern({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={`najdi-pattern ${className}`} aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={`np-${id}`} width="72" height="72" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M36 2 L70 36 L36 70 L2 36 Z" />
            <path d="M36 16 L56 36 L36 56 L16 36 Z" />
            <path d="M0 0 L10 10 M72 0 L62 10 M0 72 L10 62 M72 72 L62 62" />
            <path d="M36 32 L40 36 L36 40 L32 36 Z" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#np-${id})`} />
    </svg>
  );
}

/** Horizontal Sadu chevron band used as a refined section divider. */
export function SaduBand({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={`sadu-band ${className}`} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <defs>
        <pattern id={`sb-${id}`} width="28" height="14" patternUnits="userSpaceOnUse">
          <path d="M0 13 L7 1 L14 13 L21 1 L28 13" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <path d="M7 13 L7 9 M21 13 L21 9" stroke="currentColor" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#sb-${id})`} />
    </svg>
  );
}
