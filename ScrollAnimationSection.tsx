import { useEffect, useRef, useState, ReactNode } from 'react';

interface ScrollAnimationSectionProps {
  children: ReactNode;
  className?: string;
}

export function ScrollAnimationSection({ children, className = '' }: ScrollAnimationSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} ${isVisible ? 'animate-fade-in-up' : ''}`}
    >
      {children}
    </div>
  );
}
