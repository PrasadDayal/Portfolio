import React, { useEffect, useRef, useState } from 'react';

const HIDDEN_CLASSES = {
  curtain: 'opacity-0 translate-y-5',
  'split-left': 'opacity-0 -translate-x-8',
  'split-right': 'opacity-0 translate-x-8',
  'flip-up': 'opacity-0 translate-y-7 scale-[0.96]',
  timeline: 'opacity-0 translate-y-7 scale-[0.98]',
  'card-fan': 'opacity-0 translate-y-6 -rotate-1 scale-[0.96]',
  'glow-rise': 'opacity-0 translate-y-8 scale-[0.97]',
};

/**
 * Per-section scroll-triggered reveal using native IntersectionObserver + CSS transitions.
 */
export default function SectionReveal({
  children,
  variant = 'timeline',
  delay = 0,
  duration = 0.6,
  className = '',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenClass = HIDDEN_CLASSES[variant] || HIDDEN_CLASSES.timeline;
  const visibleClass = 'opacity-100 translate-x-0 translate-y-0 scale-100 rotate-0 blur-0';

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${Math.round(duration * 1000)}ms`,
        transitionDelay: `${Math.round(delay * 1000)}ms`,
      }}
      className={`transition-all ease-out ${visible ? visibleClass : hiddenClass} ${className}`}
    >
      {children}
    </div>
  );
}
