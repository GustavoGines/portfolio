import React, { useId } from 'react';

const Dev4ULogo = ({
  variant = 'horizontal', // 'horizontal' | 'stacked' | 'mark'
  showTagline = false,
  markSize = 42,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const cyanId = `dev4u-cyan-${uid}`;
  const blueId = `dev4u-blue-${uid}`;

  const Mark = (
    <svg
      width={markSize}
      height={Math.round(markSize * 0.76)}
      viewBox="0 0 240 182"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="dev4u-mark-svg"
    >
      <defs>
        <linearGradient id={cyanId} x1="-77" y1="-37" x2="37" y2="77" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#14E4F2" />
          <stop offset="65%" stopColor="#06C8DC" />
          <stop offset="100%" stopColor="#1587D8" />
        </linearGradient>
        <linearGradient id={blueId} x1="-37" y1="-77" x2="77" y2="37" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2A78FA" />
          <stop offset="100%" stopColor="#1854CE" />
        </linearGradient>
      </defs>
      <g transform="translate(120, 91) rotate(45)">
        <path d="M -77 3 L -57 3 L -57 57 L -3 57 L -3 77 L -77 77 Z" fill={`url(#${cyanId})`} />
        <path d="M 77 -3 L 57 -3 L 57 -57 L 3 -57 L 3 -77 L 77 -77 Z" fill={`url(#${blueId})`} />
        <path d="M -77 -37 L 37 -37 L 37 77 L 17 77 L 17 -17 L -77 -17 Z" fill={`url(#${cyanId})`} />
        <rect x="-46" y="-37" width="38" height="20" fill="#040B18" fillOpacity="0.32" />
        <path d="M -37 -77 L -17 -77 L -17 17 L 77 17 L 77 37 L -37 37 Z" fill={`url(#${blueId})`} />
        <rect x="8" y="17" width="38" height="20" fill="#040B18" fillOpacity="0.34" />
        <path d="M 17 -37 L 37 -37 L 37 77 L 17 77 Z" fill={`url(#${cyanId})`} />
      </g>
    </svg>
  );

  if (variant === 'mark') {
    return <span className={`dev4u-logo dev4u-logo--mark ${className}`}>{Mark}</span>;
  }

  return (
    <span className={`dev4u-logo dev4u-logo--${variant} ${className}`}>
      {Mark}
      <span className="dev4u-logo-wordgroup">
        <span className="dev4u-logo-wordmark">
          Dev<span className="dev4u-logo-accent">4</span>U
        </span>
        {showTagline && (
          <span className="dev4u-logo-tagline">Desarrollamos para vos</span>
        )}
      </span>
    </span>
  );
};

export default Dev4ULogo;
