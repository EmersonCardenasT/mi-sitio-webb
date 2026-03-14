// src/components/magicui/AnimatedGradientText.tsx
// Componente de Magic UI listo para usar en páginas Astro
// Uso: <AnimatedGradientText client:load text="Tu texto aquí" />

import { motion } from 'framer-motion';
import type { FC } from 'react';

interface Props {
  text: string;
  className?: string;
}

export const AnimatedGradientText: FC<Props> = ({ text, className = '' }) => {
  return (
    <motion.span
      className={`inline-block bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-400 bg-clip-text text-transparent font-black ${className}`}
      animate={{
        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: 'linear',
      }}
      style={{ backgroundSize: '200% 200%' }}
    >
      {text}
    </motion.span>
  );
};

export default AnimatedGradientText;
