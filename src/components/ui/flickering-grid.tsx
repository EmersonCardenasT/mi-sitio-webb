// ui/flickering-grid.tsx
"use client";

import { useEffect, useRef } from "react";

export default function FlickeringGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const gridSize = 50;
    const flickerChance = 0.03;

    const render = () => {
      const isDark = document.documentElement.classList.contains('dark');
      
      // Limpiar canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Dibujar grid
      for (let x = 0; x < canvas.width; x += gridSize) {
        for (let y = 0; y < canvas.height; y += gridSize) {
          if (Math.random() < flickerChance) {
            const opacity = Math.random() * 0.5;
            
            if (isDark) {
              ctx.strokeStyle = `rgba(59, 130, 246, ${opacity})`;
            } else {
              ctx.strokeStyle = `rgba(37, 99, 235, ${opacity * 0.3})`;
            }
            
            ctx.lineWidth = 1;
            ctx.strokeRect(x, y, gridSize, gridSize);
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        opacity: 0.4,
      }}
    />
  );
}