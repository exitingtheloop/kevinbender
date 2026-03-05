import { useEffect, useRef, useState, useCallback } from 'react';

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

interface ScrollRevealTextProps {
  text: string;
  className?: string;
  baseOpacity?: number;
  staggerFactor?: number;
}

export function ScrollRevealText({
  text,
  className = '',
  baseOpacity = 0.1,
  staggerFactor = 0.6,
}: ScrollRevealTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const rafIdRef = useRef<number>(0);
  const lastProgressRef = useRef<number>(0);

  const calculateProgress = useCallback(() => {
    if (!containerRef.current) return 0;

    const rect = containerRef.current.getBoundingClientRect();
    const startY = window.innerHeight * 0.7;
    const endY = window.innerHeight * 0.2;

    return clamp((startY - rect.top) / (startY - endY), 0, 1);
  }, []);

  const updateProgress = useCallback(() => {
    const newProgress = calculateProgress();
    if (Math.abs(newProgress - lastProgressRef.current) > 0.001) {
      lastProgressRef.current = newProgress;
      setProgress(newProgress);
    }

    if (isVisible) {
      rafIdRef.current = requestAnimationFrame(updateProgress);
    }
  }, [calculateProgress, isVisible]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0, rootMargin: '100px 0px' }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isVisible) {
      rafIdRef.current = requestAnimationFrame(updateProgress);
    } else {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    }

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [isVisible, updateProgress]);

  const totalChars = text.length;
  const stagger = totalChars > 0 ? staggerFactor / totalChars : 0;
  const words = text.split(' ');

  return (
    <span
      ref={containerRef}
      className={className}
      aria-label={text}
    >
      {words.map((word, wordIndex) => {
        const charOffset = words.slice(0, wordIndex).reduce((acc, w) => acc + w.length + 1, 0);
        const spaceIndex = charOffset + word.length;
        const spaceStaggerStart = spaceIndex * stagger;
        const spaceProgressRange = 1 - spaceStaggerStart;
        const spaceLocalProgress = spaceProgressRange > 0
          ? clamp((progress - spaceStaggerStart) / spaceProgressRange, 0, 1)
          : progress >= spaceStaggerStart ? 1 : 0;
        const spaceOpacity = lerp(baseOpacity, 1, easeOutCubic(spaceLocalProgress));

        return (
          <span key={wordIndex}>
            <span style={{ whiteSpace: 'nowrap' }}>
              {word.split('').map((char, charIndex) => {
                const globalIndex = charOffset + charIndex;
                const charStaggerStart = globalIndex * stagger;
                const charProgressRange = 1 - charStaggerStart;
                const localProgress = charProgressRange > 0
                  ? clamp((progress - charStaggerStart) / charProgressRange, 0, 1)
                  : progress >= charStaggerStart ? 1 : 0;
                const eased = easeOutCubic(localProgress);
                const opacity = lerp(baseOpacity, 1, eased);

                return (
                  <span
                    key={charIndex}
                    style={{ opacity }}
                    aria-hidden="true"
                  >
                    {char}
                  </span>
                );
              })}
            </span>
            {wordIndex < words.length - 1 && (
              <span style={{ opacity: spaceOpacity }} aria-hidden="true"> </span>
            )}
          </span>
        );
      })}
    </span>
  );
}
