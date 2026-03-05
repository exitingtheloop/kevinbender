import { useRef, useState, useEffect, useCallback } from 'react';

interface FitWidthHeadingProps {
  text: string;
  className?: string;
}

const BASE_FONT_SIZE = 100;
const MIN_FONT_SIZE = 24;
const MAX_FONT_SIZE = 500;

export function FitWidthHeading({ text, className = '' }: FitWidthHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const [fontSize, setFontSize] = useState(BASE_FONT_SIZE);

  const calculateFontSize = useCallback(() => {
    const container = containerRef.current;
    const measure = measureRef.current;

    if (!container || !measure) return;

    const containerWidth = container.offsetWidth;
    if (containerWidth <= 0) return;

    measure.style.fontSize = `${BASE_FONT_SIZE}px`;
    const measuredWidth = measure.offsetWidth;

    if (measuredWidth <= 0) return;

    const scale = containerWidth / measuredWidth;
    const calculatedSize = Math.floor(scale * BASE_FONT_SIZE);
    const clampedSize = Math.max(MIN_FONT_SIZE, Math.min(MAX_FONT_SIZE, calculatedSize));

    setFontSize(clampedSize);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    calculateFontSize();

    document.fonts.ready.then(() => {
      calculateFontSize();
    });

    const resizeObserver = new ResizeObserver(() => {
      calculateFontSize();
    });

    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
    };
  }, [calculateFontSize]);

  return (
    <div ref={containerRef} className={`w-full overflow-hidden ${className}`}>
      <span
        ref={measureRef}
        aria-hidden="true"
        className="absolute left-0 top-0 invisible whitespace-nowrap font-light uppercase tracking-tight pointer-events-none"
        style={{ fontSize: `${BASE_FONT_SIZE}px` }}
      >
        {text}
      </span>
      <h2
        className="block w-full whitespace-nowrap overflow-hidden leading-[0.85] uppercase font-thin tracking-tight text-stone-900"
        style={{ fontSize: `${fontSize}px` }}
      >
        {text}
      </h2>
    </div>
  );
}
