import React from 'react';
import type { GuideId } from '../../types';

interface GuideAvatarProps {
  guideId: GuideId;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_MAP = {
  sm: 'w-9 h-9',
  md: 'w-11 h-11',
  lg: 'w-14 h-14',
};

export const GuideAvatar: React.FC<GuideAvatarProps> = ({ guideId, size = 'md' }) => {
  const sizeClass = SIZE_MAP[size];

  if (guideId === 'sora') {
    return (
      <div
        className={`${sizeClass} shrink-0 rounded-full bg-vpink-950 border-2 border-vpink-400 flex items-center justify-center shadow-md shadow-vpink-500/20 overflow-hidden`}
        aria-label="ソラ（初心者視点）"
      >
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <circle cx="32" cy="32" r="30" fill="#3A0B1E" />
          {/* Hair back */}
          <path d="M14 34c0-11 8-20 18-20s18 9 18 20v12H14V34z" fill="#FF5C93" opacity="0.9" />
          {/* Face */}
          <circle cx="32" cy="34" r="13" fill="#FFE6EE" />
          {/* Bangs */}
          <path d="M19 29c3-8 10-11 13-11s10 3 13 11c-4-3-8-4-13-4s-9 1-13 4z" fill="#F23878" />
          {/* Curious eyes */}
          <circle cx="27" cy="34" r="2.1" fill="#111A42" />
          <circle cx="37" cy="34" r="2.1" fill="#111A42" />
          <circle cx="27.7" cy="33.3" r="0.7" fill="#FFFFFF" />
          <circle cx="37.7" cy="33.3" r="0.7" fill="#FFFFFF" />
          {/* Surprised / curious mouth */}
          <circle cx="32" cy="40" r="2.2" fill="#F23878" />
          {/* Question spark */}
          <circle cx="50" cy="16" r="4" fill="#FF5C93" />
          <text x="50" y="18.5" textAnchor="middle" fontSize="6" fontWeight="bold" fill="#FFF">
            ?
          </text>
        </svg>
      </div>
    );
  }

  if (guideId === 'ren') {
    return (
      <div
        className={`${sizeClass} shrink-0 rounded-full bg-peridot-950 border-2 border-peridot-400 flex items-center justify-center shadow-md shadow-peridot-400/20 overflow-hidden`}
        aria-label="レン（実務・構造解説）"
      >
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <circle cx="32" cy="32" r="30" fill="#1D2E06" />
          {/* Hair */}
          <path d="M16 32c0-10 7-18 16-18s16 8 16 18v8H16v-8z" fill="#8CC61F" />
          {/* Face */}
          <circle cx="32" cy="34" r="12.5" fill="#F3FCE4" />
          {/* Spiky bangs */}
          <path d="M19 28l5-8 8 4 6-5 7 9c-4-2-9-3-13-3s-9 1-13 3z" fill="#A8E038" />
          {/* Glasses */}
          <rect x="22" y="31" width="8.5" height="6" rx="1.5" fill="none" stroke="#1B2A6B" strokeWidth="1.8" />
          <rect x="33.5" y="31" width="8.5" height="6" rx="1.5" fill="none" stroke="#1B2A6B" strokeWidth="1.8" />
          <line x1="30.5" y1="34" x2="33.5" y2="34" stroke="#1B2A6B" strokeWidth="1.8" />
          {/* Eyes */}
          <circle cx="26.2" cy="34" r="1.5" fill="#111A42" />
          <circle cx="37.8" cy="34" r="1.5" fill="#111A42" />
          {/* Confident smile */}
          <path d="M28 40c2.5 2 5.5 2 8 0" fill="none" stroke="#1B2A6B" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} shrink-0 rounded-full bg-ultramarine-800 border-2 border-gold-400 flex items-center justify-center shadow-md shadow-gold-400/20 overflow-hidden`}
      aria-label="タクミ（メタ知見・本質）"
    >
      <svg viewBox="0 0 64 64" className="w-full h-full">
        <circle cx="32" cy="32" r="30" fill="#1B2A6B" />
        {/* Hair */}
        <path d="M16 32c0-11 7-19 16-19s16 8 16 19v6H16v-6z" fill="#283D9E" />
        {/* Face */}
        <circle cx="32" cy="34" r="12.5" fill="#E8EEFF" />
        {/* Swept hair */}
        <path d="M18 29c4-9 11-12 17-12 5 0 9 3 11 9-5-2-10-3-16-2-5 1-9 3-12 5z" fill="#0B112B" />
        {/* Calm eyes */}
        <line x1="24" y1="33.5" x2="29" y2="33.5" stroke="#111A42" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="35" y1="33.5" x2="40" y2="33.5" stroke="#111A42" strokeWidth="2.2" strokeLinecap="round" />
        {/* Beard / chin accent */}
        <path d="M27 42c3 1.8 7 1.8 10 0" fill="none" stroke="#283D9E" strokeWidth="2" strokeLinecap="round" />
        {/* Gold star badge */}
        <polygon points="50,11 51.8,14.8 56,15.3 53,18.2 53.7,22.3 50,20.3 46.3,22.3 47,18.2 44,15.3 48.2,14.8" fill="#F5C451" />
      </svg>
    </div>
  );
};
