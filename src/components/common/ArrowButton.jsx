import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * Animated Arrow Action Button (Mobile Touch Optimized)
 * Uses Lucide ArrowUpRight icon with smooth dual-arrow glide animation and instant active feedback.
 */
export default function ArrowButton({
  children = 'Get started',
  href,
  onClick,
  className = '',
  bg = '#000066',
  text = '#ffffff',
  iconBg = '#FFFF99',
  iconColor = '#000066',
  hoverBg = '#000080',
}) {
  const isButton = Boolean(onClick) || !href;
  const Component = isButton ? 'button' : 'a';

  const handleClick = (e) => {
    if (onClick) {
      onClick(e);
    }
  };

  return (
    <Component
      {...(isButton ? { type: 'button' } : { href })}
      onClick={handleClick}
      className={`animated-arrow-btn text-sm sm:text-base ${className}`}
      style={{
        '--btn-bg': bg,
        '--btn-text': text,
        '--btn-icon-bg': iconBg,
        '--btn-icon-color': iconColor,
        '--btn-hover-bg': hoverBg,
      }}
    >
      <span className="button__icon-wrapper">
        {/* Original Lucide Arrow */}
        <ArrowUpRight className="button__icon-svg w-4 h-4 stroke-[2.5]" />

        {/* Duplicate Lucide Arrow that slides in on hover */}
        <ArrowUpRight className="button__icon-svg button__icon-svg--copy w-4 h-4 stroke-[2.5]" />
      </span>
      <span>{children}</span>
    </Component>
  );
}
