import React, { useEffect, useRef, useState } from 'react';

/**
 * WordReveal Component (Mobile & GPU-Tuned)
 * - Reveals text word-by-word on scroll
 * - Words transition smoothly from muted gray (inactiveColor) to full vibrant color (activeColor)
 * - Uses responsive IntersectionObserver with early trigger threshold
 */
export default function WordReveal({
  text = '',
  as: Component = 'span',
  className = '',
  activeColor = 'text-[#000066]',
  inactiveColor = 'text-slate-300',
  delay = 50,
  stagger = 45,
  children,
  once = true
}) {
  const containerRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (once && containerRef.current) {
            observer.unobserve(containerRef.current);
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

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [once]);

  // Split string into words while preserving spaces
  const words = typeof text === 'string' && text.length > 0 ? text.split(' ') : [];

  return (
    <Component ref={containerRef} className={className}>
      {words.length > 0 ? (
        words.map((word, idx) => (
          <span
            key={idx}
            className={`inline-block transition-colors duration-400 ease-out mr-[0.25em] last:mr-0 ${
              isVisible ? activeColor : inactiveColor
            }`}
            style={{
              transitionDelay: isVisible ? `${delay + idx * stagger}ms` : '0ms',
            }}
          >
            {word}
          </span>
        ))
      ) : (
        <span
          className={`inline-block transition-colors duration-400 ease-out ${
            isVisible ? activeColor : inactiveColor
          }`}
          style={{ transitionDelay: `${delay}ms` }}
        >
          {children}
        </span>
      )}
    </Component>
  );
}
