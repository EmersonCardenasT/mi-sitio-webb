// src/components/magicui/NumberTicker.tsx
// Contador animado de Magic UI - perfecto para la sección de estadísticas
// Uso: <NumberTicker client:visible value={100} prefix="+" suffix=" empresas" />

import { useEffect, useRef, useState } from 'react';
import { useInView, animate } from 'framer-motion';

interface Props {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export const NumberTicker = ({
  value,
  prefix = '',
  suffix = '',
  duration = 2,
  className = '',
}: Props) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, value, {
      duration,
      ease: 'easeOut',
      onUpdate(latest) {
        setDisplay(Math.round(latest));
      },
    });
    return () => controls.stop();
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}{display}{suffix}
    </span>
  );
};

export default NumberTicker;
