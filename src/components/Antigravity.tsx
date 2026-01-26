import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface FloatingElement {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  element: HTMLDivElement;
}

interface AntigravityProps {
  elementCount?: number;
  className?: string;
}

export function Antigravity({ elementCount = 15, className = '' }: AntigravityProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<FloatingElement[]>([]);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();

    // Create floating elements
    elementsRef.current = Array.from({ length: elementCount }, (_, i) => {
      const element = document.createElement('div');
      const size = Math.random() * 60 + 20; // 20-80px
      
      element.className = 'absolute rounded-full backdrop-blur-md border transition-all duration-300';
      element.style.width = `${size}px`;
      element.style.height = `${size}px`;
      
      // Random gradient colors with theme colors
      const gradients = [
        'bg-gradient-to-br from-[#9d003d]/20 to-[#51001f]/20 border-[#9d003d]/30',
        'bg-gradient-to-br from-[#840033]/20 to-[#6b0029]/20 border-[#840033]/30',
        'bg-gradient-to-br from-[#51001f]/20 to-[#4c001d]/20 border-[#51001f]/30',
        'bg-gradient-to-br from-white/10 to-white/5 border-white/20',
      ];
      
      element.className += ' ' + gradients[Math.floor(Math.random() * gradients.length)];
      
      container.appendChild(element);

      return {
        id: i,
        x: Math.random() * (rect.width - size),
        y: Math.random() * (rect.height - size),
        size,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        element,
      };
    });

    // Animation loop
    const animate = () => {
      const rect = container.getBoundingClientRect();

      elementsRef.current.forEach((item) => {
        // Update position
        item.x += item.speedX;
        item.y += item.speedY;

        // Bounce off edges
        if (item.x <= 0 || item.x >= rect.width - item.size) {
          item.speedX *= -1;
          item.x = Math.max(0, Math.min(item.x, rect.width - item.size));
        }
        if (item.y <= 0 || item.y >= rect.height - item.size) {
          item.speedY *= -1;
          item.y = Math.max(0, Math.min(item.y, rect.height - item.size));
        }

        // Apply position
        item.element.style.transform = `translate(${item.x}px, ${item.y}px)`;
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Mouse interaction - elements float away from cursor
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      elementsRef.current.forEach((item) => {
        const centerX = item.x + item.size / 2;
        const centerY = item.y + item.size / 2;
        
        const dx = centerX - mouseX;
        const dy = centerY - mouseY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // Antigravity effect - push away from cursor
        if (distance < 150) {
          const force = (150 - distance) / 150;
          item.speedX += (dx / distance) * force * 0.3;
          item.speedY += (dy / distance) * force * 0.3;
          
          // Add glow effect on hover
          item.element.style.boxShadow = `0 0 ${20 * force}px rgba(157, 0, 61, ${0.5 * force})`;
        } else {
          item.element.style.boxShadow = '';
        }
        
        // Damping to prevent infinite acceleration
        item.speedX *= 0.98;
        item.speedY *= 0.98;
      });
    };

    container.addEventListener('mousemove', handleMouseMove);

    // Cleanup
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      container.removeEventListener('mousemove', handleMouseMove);
      elementsRef.current.forEach((item) => {
        if (item.element.parentNode) {
          item.element.parentNode.removeChild(item.element);
        }
      });
    };
  }, [elementCount]);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      style={{ zIndex: 1 }}
    >
      {/* Container for floating elements - they're added via DOM manipulation for performance */}
    </div>
  );
}
