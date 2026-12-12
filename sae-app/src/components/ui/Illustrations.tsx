import React from 'react';

interface IllustrationProps {
  size?: number;
  className?: string;
}

export const BreathingArt: React.FC<IllustrationProps> = ({ size = 80, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
    <circle cx="50" cy="50" r="42" fill="url(#breathGradient)" opacity="0.25" />
    <path d="M30 55 C30 42 42 35 50 40 C58 35 70 42 70 55 C70 65 58 72 50 75 C42 72 30 65 30 55 Z" fill="#4DB6AC" opacity="0.85" />
    <circle cx="43" cy="50" r="3" fill="#1B4D47" />
    <circle cx="57" cy="50" r="3" fill="#1B4D47" />
    <path d="M47 57 Q50 60 53 57" stroke="#1B4D47" strokeWidth="2" strokeLinecap="round" />
    <defs>
      <radialGradient id="breathGradient" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(50 50) scale(42)">
        <stop stopColor="#80CBC4" />
        <stop offset="1" stopColor="#B2DFDB" stopOpacity="0" />
      </radialGradient>
    </defs>
  </svg>
);

export const JournalArt: React.FC<IllustrationProps> = ({ size = 80, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
    <rect x="25" y="20" width="50" height="60" rx="6" fill="#B39DDB" opacity="0.9" />
    <line x1="35" y1="35" x2="65" y2="35" stroke="white" strokeWidth="3" strokeLinecap="round" />
    <line x1="35" y1="47" x2="60" y2="47" stroke="white" strokeWidth="3" strokeLinecap="round" />
    <line x1="35" y1="59" x2="50" y2="59" stroke="white" strokeWidth="3" strokeLinecap="round" />
    <path d="M68 62 L78 72 L72 78 L62 68 Z" fill="#FFAB91" />
    <polygon points="62,68 60,75 67,73" fill="#BF360C" />
  </svg>
);

export const ScholarArt: React.FC<IllustrationProps> = ({ size = 80, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={className}>
    <path d="M50 20 L85 38 L50 56 L15 38 Z" fill="#4DB6AC" />
    <rect x="35" y="48" width="30" height="22" rx="4" fill="#80CBC4" />
    <line x1="85" y1="38" x2="85" y2="65" stroke="#004D40" strokeWidth="3" strokeLinecap="round" />
    <circle cx="85" cy="67" r="4" fill="#004D40" />
  </svg>
);
