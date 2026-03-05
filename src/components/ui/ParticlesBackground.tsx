"use client";

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  targetX: number;
  targetY: number;
  angle: number;
  speed: number;
}

const COLORS = ['#696CFF', '#834BFF', '#FF6B9C', '#4B4CB5', '#A3A6FF'];

export default function ParticlesBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let width = window.innerWidth;
    let height = window.innerHeight;

    // We only want the particles to be dense around the right/center
    const initParticles = () => {
      particles = [];
      const particleCount = window.innerWidth < 768 ? 150 : 350;

      for (let i = 0; i < particleCount; i++) {
        // Distribute mostly on the right half, some in the center
        const x = (Math.random() * 0.8 + 0.2) * width;
        const y = Math.random() * height;
        // z controls depth/parallax
        const z = Math.random() * 2 + 0.5;

        // Angle and speed for base slow drift
        const angle = Math.random() * Math.PI * 2;
        const speed = (Math.random() * 0.2 + 0.1) / z;

        particles.push({
          x,
          y,
          z,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          size: (Math.random() * 1.5 + 0.5) * z,
          targetX: x,
          targetY: y,
          angle,
          speed: speed * 2
        });
      }
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      initParticles();
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse pos from -1 to 1
      mouseRef.current.targetX = (e.clientX / width - 0.5) * 2;
      mouseRef.current.targetY = (e.clientY / height - 0.5) * 2;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth mouse movement for parallax
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      const time = Date.now() * 0.0001;

      particles.forEach((p, i) => {
        // Base drift based on time & sin/cos waves for organic flow
        const swayX = Math.sin(time * 2 + p.y * 0.01) * 0.5;
        const swayY = Math.cos(time * 2 + p.x * 0.01) * 0.5;

        p.x += p.vx + swayX;
        p.y += p.vy + swayY;

        // Wrap around map
        if (p.x < -100) p.x = width + 100;
        if (p.x > width + 100) p.x = -100;
        if (p.y < -100) p.y = height + 100;
        if (p.y > height + 100) p.y = -100;

        // Parallax offset based on mouse interaction and particle depth (z)
        const parallaxX = mouseRef.current.x * 100 * p.z;
        const parallaxY = mouseRef.current.y * 100 * p.z;

        const drawX = p.x - parallaxX;
        const drawY = p.y - parallaxY;

        // Draw particle (short dashes or dots based on speed direction)
        ctx.beginPath();
        // Dashes are drawn by making a line from current to current + velocity
        ctx.moveTo(drawX, drawY);
        const trailLength = 3 * p.z;
        ctx.lineTo(drawX + (p.vx + swayX) * trailLength, drawY + (p.vy + swayY) * trailLength);

        ctx.strokeStyle = p.color;
        
        // Define opacity based on distance from center/sweet spot
        // The particles fade out near the absolute edges
        const opacityEdge = Math.min(1, Math.min(drawX / 200, (width - drawX) / 200));
        ctx.globalAlpha = Math.max(0, opacityEdge) * 0.7 * (1 / p.z);
        
        ctx.lineWidth = p.size;
        ctx.lineCap = 'round';
        ctx.stroke();
      });

      ctx.globalAlpha = 1;

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
