import { useEffect, useRef, useState } from 'react';

function ScrollReveal({ animation, className = '', children }) {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () =>
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window),
  );

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={`${className} ${
        isVisible ? animation : 'opacity-0'
      } motion-reduce:opacity-100 motion-reduce:animate-none`}
    >
      {children}
    </div>
  );
}

export default ScrollReveal;
