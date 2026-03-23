// ui/globe.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let rotation = 0;

    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = Math.min(centerX, centerY) * 0.7;

    // Generar puntos del globo
    const points: Array<{ x: number; y: number; z: number }> = [];
    const numPoints = 1500;

    for (let i = 0; i < numPoints; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;

      points.push({
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi),
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      rotation += 0.002;

      points.forEach((point) => {
        const rotatedX = point.x * Math.cos(rotation) - point.z * Math.sin(rotation);
        const rotatedZ = point.x * Math.sin(rotation) + point.z * Math.cos(rotation);

        const scale = 1 / (1 + rotatedZ * 0.5);
        const x = centerX + rotatedX * radius * scale;
        const y = centerY + point.y * radius * scale;

        // Tonos más azules
        const isDark = document.documentElement.classList.contains('dark');
        const opacity = (rotatedZ + 1) / 2;
        
        if (isDark) {
          // Modo oscuro - azules más brillantes
          ctx.fillStyle = `rgba(96, 165, 250, ${opacity * 0.7})`;
        } else {
          // Modo claro - azules vibrantes
          ctx.fillStyle = `rgba(37, 99, 235, ${opacity * 0.6})`;
        }

        const size = Math.max(1, 2 * scale);
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
      transition={{ duration: 1, ease: "easeOut" }}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
        }}
      />
      
      {/* Glow effect */}
      <div
        style={{
          position: "absolute",
          inset: "10%",
          background: "radial-gradient(circle, rgba(59, 130, 246, 0.2), transparent 70%)",
          borderRadius: "50%",
          filter: "blur(40px)",
          pointerEvents: "none",
        }}
      />
    </motion.div>
  );
}