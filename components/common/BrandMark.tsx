import React from "react";

interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 34, className = "" }: BrandMarkProps) {
  return (
    <span
      style={{ width: size, height: size }}
      className={`grid place-items-center rounded-[9px] bg-[#0E0E10] text-[#C9A227] shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg
        width={Math.round(size * 0.56)}
        height={Math.round(size * 0.56)}
        viewBox="0 0 32 32"
        fill="none"
      >
        <path
          d="M16 3L28 16L16 29L4 16L16 3Z"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M16 9.5L22 20.5H10L16 9.5Z"
          fill="currentColor"
        />
      </svg>
    </span>
  );
}
