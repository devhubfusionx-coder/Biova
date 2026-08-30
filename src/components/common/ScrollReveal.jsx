import React, { useEffect, useRef, useState } from 'react';

/**
 * ScrollReveal Component (Mobile & 60/120fps Optimized)
 * - Smoothly animates children with GPU-accelerated opacity and transform transitions
 * - Avoids transition-all to eliminate mobile layout recalculations and scroll stutter
 * - Uses responsive IntersectionObserver with early trigger threshold for buttery scrolling
 */
export default function ScrollReveal({
  children,
  className = '',
  delay = 0,
  duration = 600,
  direction = 'up', // 'up' | 'down' | 'left' | 'right' | 'none'
  once = true,
  scale = false,
  as: Component = 'div',
  ...props
}) {
  const domRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if IntersectionObserver is available
    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once && domRef.current) {
            observer.unobserve(domRef.current);
          }
        } else if (!once) {
          setIsVisible(false);
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -15px 0px',
      }
    );

    if (domRef.current) {
      observer.observe(domRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [once]);

  const getTransformStyle = () => {
    if (isVisible) {
      return {
        opacity: 1,
        transform: 'translate3d(0, 0, 0) scale(1)',
      };
    }

    let transform = '';
    if (direction === 'up') transform = 'translate3d(0, 20px, 0)';
    else if (direction === 'down') transform = 'translate3d(0, -20px, 0)';
    else if (direction === 'left') transform = 'translate3d(20px, 0, 0)';
    else if (direction === 'right') transform = 'translate3d(-20px, 0, 0)';
    else transform = 'translate3d(0, 0, 0)';

    if (scale) transform += ' scale(0.97)';

    return {
      opacity: 0,
      transform,
    };
  };

  const transformStyle = getTransformStyle();

  return (
    <Component
      ref={domRef}
      className={className}
      style={{
        ...transformStyle,
        transitionProperty: 'opacity, transform',
        transitionDuration: `${duration}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        transitionDelay: isVisible ? `${delay}ms` : '0ms',
        willChange: isVisible ? 'auto' : 'opacity, transform',
      }}
      {...props}
    >
      {children}
    </Component>
  );
}
