// src/components/magicui/ShimmerButton.tsx
// Botón con efecto shimmer de Magic UI
// Uso: <ShimmerButton client:load label="Solicitar Demo" href="/contacto" />

import { motion } from 'framer-motion';
import type { FC } from 'react';

interface Props {
  label: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

export const ShimmerButton: FC<Props> = ({ label, href, onClick, className = '' }) => {
  const base = (
    <motion.span
      className={`relative inline-flex items-center justify-center px-8 py-4 font-bold text-white rounded-xl overflow-hidden bg-primary cursor-pointer ${className}`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
    >
      {/* Shimmer overlay */}
      <motion.span
        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
        animate={{ translateX: ['−100%', '200%'] }}
        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1.5 }}
      />
      <span className="relative z-10">{label}</span>
    </motion.span>
  );

  if (href) {
    return <a href={href}>{base}</a>;
  }
  return base;
};

export default ShimmerButton;
