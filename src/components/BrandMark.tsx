import React from 'react';

interface BrandMarkProps {
  variant?: 'hero' | 'wordmark' | 'seal';
  size?: number;
  className?: string;
}

/**
 * Hand-crafted SVG reproducing 4AM Croissanterie's vertical fluid "4am" calligraphy
 * wordmark paired with its tracked condensed "CROISSANTERIE" sub-label.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'wordmark',
  size = 44,
  className = '',
}) => {
  if (variant === 'seal') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        className={`brand-seal-svg ${className}`.trim()}
        aria-hidden="true"
      >
        <circle cx="60" cy="60" r="58" fill="currentColor" />
        <circle
          cx="60"
          cy="60"
          r="52"
          stroke="#FAF3E8"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />
        <g
          transform="translate(7 1)"
          stroke="#FAF3E8"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M23 41 L19.5 64 L32.5 64 M31 39 L30.5 79" />
          <path d="M51 54 C51 43 44 41 41.5 52 C39 63 39.5 76 44 76.5 C48 77 50.5 68 51.5 57 L52 75.5" />
          <path d="M59 44 L59 76 M59 53 C61 42 68.5 42 69 53 L69 75.5 M69 53 C71 42 79 42 80 53 L80 73 C80 77 83.5 77 86.5 71" />
        </g>
      </svg>
    );
  }

  const isHero = variant === 'hero';
  return (
    <svg
      viewBox="0 0 260 128"
      fill="none"
      className={`brand-wordmark-svg ${isHero ? 'is-hero' : ''} ${className}`.trim()}
      role="img"
      aria-label="4AM Croissanterie"
    >
      <g
        transform="translate(17 0)"
        stroke="currentColor"
        strokeWidth={isHero ? 10.5 : 11}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* 4 */}
        <path d="M40 20 L31 66 L61 66 M58 17 L57 90" />
        {/* a */}
        <path d="M106 41 C106 20 90 17 84 40 C78 62 79 86 90 88 C99 89 105 72 107 49 L109 86" />
        {/* m */}
        <path d="M128 24 L128 87 M128 43 C133 21 151 21 153 43 L153 86 M153 43 C158 21 177 21 179 43 L179 80 C179 89 188 89 195 75" />
      </g>
      <text
        x="130"
        y="121"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="'Barlow Condensed', sans-serif"
        fontWeight="700"
        fontSize="24"
        letterSpacing="3.8"
      >
        CROISSANTERIE
      </text>
    </svg>
  );
};
