import React from 'react';

interface BrandMarkProps {
  className?: string;
  dark?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-6 h-6', dark = false }) => {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="14"
        cy="14"
        r="11"
        stroke={dark ? '#DEDCD3' : '#101F30'}
        strokeOpacity={dark ? 0.35 : 0.25}
        strokeWidth="1.25"
      />
      <path
        d="M14 2V6M14 22V26M2 14H6M22 14H26"
        stroke="#B3945E"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <polygon
        points="14,6.5 18.5,19 14,16.5 9.5,19"
        fill={dark ? '#FCFBF7' : '#101F30'}
      />
      <circle cx="14" cy="14" r="1.5" fill="#B85327" />
    </svg>
  );
};
