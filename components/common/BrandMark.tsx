import React from "react";

interface BrandMarkProps {
  size?: number;
  className?: string;
}

export function BrandMark({ size = 36, className = "" }: BrandMarkProps) {
  return (
    <span
      style={{ width: size, height: size }}
      className={`grid place-items-center rounded-[10px] bg-gradient-to-br from-[#1C180D] via-[#111115] to-[#0A0A0C] border border-[#D4AF37]/45 text-[#F2D06B] shadow-[0_0_20px_rgba(212,175,55,0.18)] shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg
        width={Math.round(size * 0.58)}
        height={Math.round(size * 0.58)}
        viewBox="0 0 32 32"
        fill="none"
      >
        <path
          d="M16 3L28 16L16 29L4 16L16 3Z"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M16 9L22.5 20.5H9.5L16 9Z"
          fill="currentColor"
          fillOpacity="0.9"
        />
      </svg>
    </span>
  );
}
