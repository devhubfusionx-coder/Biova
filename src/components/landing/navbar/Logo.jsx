import React from 'react';
import biovaLogo from '../../../assets/Biova.svg';

/**
 * Biova Logo Component
 * Uses the original Biova.svg asset placed in the middle of the navbar.
 */
export default function Logo({ className = 'h-7 sm:h-8 w-auto' }) {
  return (
    <div className="flex items-center justify-center select-none group cursor-pointer transition-transform duration-200 hover:scale-[1.02]">
      <img
        src={biovaLogo}
        alt="Biova Logo"
        className={`${className} object-contain transition-opacity duration-200`}
      />
    </div>
  );
}
