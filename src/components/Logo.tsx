'use client';

import React from 'react';
import Link from 'next/link';

interface LogoProps {
  variant?: 'full' | 'icon-only' | 'white' | 'compact';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showTagline?: boolean;
  href?: string;
}

export const LogoIcon: React.FC<{ size?: number; className?: string }> = ({
  size = 40,
  className = '',
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      className={`flex-shrink-0 transition-transform duration-300 hover:scale-105 select-none ${className}`}
      aria-label="Machiavelli Icon"
    >
      <defs>
        {/* Top-Left Outer: Emerald Leaf Green */}
        <linearGradient id="iconGreenOuter" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00E676" />
          <stop offset="50%" stopColor="#00C853" />
          <stop offset="100%" stopColor="#00832D" />
        </linearGradient>

        {/* Top-Left Inner: Electric Lime to Sun Yellow */}
        <linearGradient id="iconYellowInner" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFEE58" />
          <stop offset="50%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#AEEA00" />
        </linearGradient>

        {/* Top-Right Outer: Warm Coral to Crimson Red */}
        <linearGradient id="iconRedOuter" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF5252" />
          <stop offset="40%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#D50000" />
        </linearGradient>

        {/* Top-Right Inner: Radiant Tangerine to Warm Orange */}
        <linearGradient id="iconOrangeInner" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFD54F" />
          <stop offset="50%" stopColor="#FF9800" />
          <stop offset="100%" stopColor="#FF6D00" />
        </linearGradient>

        {/* Bottom-Right Outer: Neon Violet to Deep Royal Purple */}
        <linearGradient id="iconPurpleOuter" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9333EA" />
          <stop offset="50%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#4A148C" />
        </linearGradient>

        {/* Bottom-Right Inner: Electric Magenta to Rose Pink */}
        <linearGradient id="iconPinkInner" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FF4081" />
          <stop offset="50%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#C2185B" />
        </linearGradient>

        {/* Bottom-Left Outer: Electric Royal Blue to Navy */}
        <linearGradient id="iconBlueOuter" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="50%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#172554" />
        </linearGradient>

        {/* Bottom-Left Inner: Electric Sky Blue to Cyan */}
        <linearGradient id="iconCyanInner" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>

        <filter id="iconSoftGlow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="6" stdDeviation="10" floodColor="#000000" floodOpacity="0.10" />
        </filter>
      </defs>

      <g filter="url(#iconSoftGlow)">
        {/* TOP-LEFT (Green & Yellow) */}
        <path
          d="M 84 256 C 84 160.95 160.95 84 256 84 L 256 160 C 202.98 160 160 202.98 160 256 Z"
          fill="url(#iconGreenOuter)"
        />
        <path
          d="M 148 256 C 148 196.35 196.35 148 256 148 L 256 216 C 233.91 216 216 233.91 216 256 Z"
          fill="url(#iconYellowInner)"
        />

        {/* TOP-RIGHT (Red & Orange) */}
        <path
          d="M 256 84 C 351.05 84 428 160.95 428 256 L 352 256 C 352 202.98 309.02 160 256 160 Z"
          fill="url(#iconRedOuter)"
        />
        <path
          d="M 256 148 C 315.65 148 364 196.35 364 256 L 296 256 C 296 233.91 278.09 216 256 216 Z"
          fill="url(#iconOrangeInner)"
        />

        {/* BOTTOM-RIGHT (Purple & Pink) */}
        <path
          d="M 428 256 C 428 351.05 351.05 428 256 428 L 256 352 C 309.02 352 352 309.02 352 256 Z"
          fill="url(#iconPurpleOuter)"
        />
        <path
          d="M 364 256 C 364 315.65 315.65 364 256 364 L 256 296 C 278.09 296 296 278.09 296 256 Z"
          fill="url(#iconPinkInner)"
        />

        {/* BOTTOM-LEFT (Dark Blue & Cyan) */}
        <path
          d="M 256 428 C 160.95 428 84 351.05 84 256 L 160 256 C 160 309.02 202.98 352 256 352 Z"
          fill="url(#iconBlueOuter)"
        />
        <path
          d="M 256 364 C 196.35 364 148 315.65 148 256 L 216 256 C 216 278.09 233.91 296 256 296 Z"
          fill="url(#iconCyanInner)"
        />

        {/* Central White Square Aperture */}
        <rect x="204" y="204" width="104" height="104" rx="4" fill="#FFFFFF" />
      </g>
    </svg>
  );
};

export const Logo: React.FC<LogoProps> = ({
  variant = 'full',
  size = 'md',
  className = '',
  showTagline = true,
  href = '/',
}) => {
  const iconPixelSize =
    size === 'sm' ? 30 : size === 'md' ? 40 : size === 'lg' ? 48 : 58;
  const titleSizeClass =
    size === 'sm'
      ? 'text-lg tracking-tight'
      : size === 'md'
      ? 'text-xl sm:text-2xl tracking-tight'
      : size === 'lg'
      ? 'text-2xl sm:text-3xl tracking-tight'
      : 'text-3xl sm:text-4xl tracking-tight';

  const textColorClass = variant === 'white' ? 'text-white' : 'text-brand-dark';
  const taglineColorClass = variant === 'white' ? 'text-gray-400' : 'text-brand-subtext';

  const content = (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 group ${className}`}>
      {/* Brand Icon */}
      <div className="relative flex-shrink-0">
        <LogoIcon size={iconPixelSize} />
      </div>

      {/* Brand Text Lockup */}
      {variant !== 'icon-only' && (
        <div className="flex flex-col select-none">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-black ${titleSizeClass} ${textColorClass} transition-colors group-hover:text-lavender-600 font-sans uppercase`}
            >
              MACHIAVELLI
            </span>
            <span className="w-2 h-2 rounded-full bg-mint-500 animate-pulse flex-shrink-0" />
          </div>

          {showTagline && (
            <span
              className={`hidden sm:inline-block text-[9.5px] sm:text-[10px] font-extrabold ${taglineColorClass} tracking-wider uppercase leading-tight`}
            >
              QUALITY • REVIEWS • VALUE
            </span>
          )}
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender-500 rounded-xl"
        aria-label="Machiavelli Home"
      >
        {content}
      </Link>
    );
  }

  return content;
};
