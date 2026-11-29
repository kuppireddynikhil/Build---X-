import React, { useState } from 'react';
import { DESIGN_IMAGES } from '../assets/designImages';

interface BuildXLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
  onClick?: () => void;
}

export const BuildXLogo: React.FC<BuildXLogoProps> = ({
  variant = 'light',
  size = 'md',
  onClick,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const iconSize = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';
  const textSize = size === 'sm' ? 'text-lg' : 'text-[22px]';
  const buildColor = variant === 'dark' ? 'text-white' : 'text-[#0B1026]';
  const xColor = variant === 'dark' ? 'text-[#5A9BFF]' : 'text-[#0055F5]';

  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2.5 group focus:outline-none whitespace-nowrap cursor-pointer"
      aria-label="Build-X Home"
    >
      {!imgFailed ? (
        <img
          src={DESIGN_IMAGES.brandLogo}
          alt="Build-X Emblem"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`${iconSize} rounded-xl object-contain shrink-0 transition-transform duration-200 group-hover:scale-105`}
        />
      ) : (
        <div
          className={`${iconSize} rounded-xl bg-gradient-to-br from-[#0055F5] to-[#0041BF] flex items-center justify-center text-white shadow-sm shrink-0`}
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
          </svg>
        </div>
      )}
      <span className={`font-display font-extrabold tracking-tight ${textSize} leading-none`}>
        <span className={buildColor}>Build-</span>
        <span className={xColor}>X</span>
      </span>
    </button>
  );
};
