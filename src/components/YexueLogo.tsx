import React from "react";

interface YexueLogoProps {
  className?: string;
}

export function YexueLogo({ className = "w-9 h-9" }: YexueLogoProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer broken violet arc */}
      <path
        d="M 12 29 A 44 44 0 0 1 88 29"
        stroke="#3B1E6D"
        strokeWidth="3.2"
        strokeLinecap="butt"
      />
      {/* Main circular violet ring with architectural gap */}
      <path
        d="M 85 26 A 41 41 0 1 1 56 90.5"
        stroke="#3B1E6D"
        strokeWidth="2.8"
        strokeLinecap="butt"
      />
      <path
        d="M 48 90.5 A 41 41 0 0 1 14 31"
        stroke="#3B1E6D"
        strokeWidth="2.8"
        strokeLinecap="butt"
      />
      {/* Inner graphite arc */}
      <path
        d="M 18 32 A 36 36 0 0 1 82 32"
        stroke="#71717A"
        strokeWidth="2.4"
        strokeLinecap="butt"
      />
      <path
        d="M 84 37 A 36 36 0 0 1 18 68"
        stroke="#71717A"
        strokeWidth="2.4"
        strokeLinecap="butt"
      />
      {/* Geometric architectural 'Y' */}
      <path
        d="M 28 31 L 50 53 L 72 31"
        stroke="#3B1E6D"
        strokeWidth="3.8"
        strokeLinejoin="miter"
        strokeLinecap="square"
      />
      <path
        d="M 50 53 L 50 75"
        stroke="#3B1E6D"
        strokeWidth="3.8"
        strokeLinecap="square"
      />
      {/* Architectural datum point */}
      <circle cx="50" cy="34" r="2.5" fill="#71717A" />
    </svg>
  );
}

