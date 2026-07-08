'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;

    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    let ringX = mouseX;
    let ringY = mouseY;

    let animationFrame;

    // Move the dot instantly
    const moveCursor = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    };

    // Animate the ring smoothly
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

      animationFrame = requestAnimationFrame(animateRing);
    };

    animateRing();

    // Hover effect
    const handleHover = (e) => {
      const interactive = e.target.closest(
        'a, button, input, textarea, select, label, summary, [role="button"], [data-cursor]'
      );

      if (interactive) {
        ring.style.width = '60px';
        ring.style.height = '60px';
        ring.style.background = 'rgba(233,195,73,0.15)';
        ring.style.borderColor = '#e9c349';
        ring.style.borderWidth = '2px';

        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(0.6)`;
      } else {
        ring.style.width = '40px';
        ring.style.height = '40px';
        ring.style.background = 'transparent';
        ring.style.borderColor = '#e9c349';
        ring.style.borderWidth = '1px';

        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(1)`;
      }
    };

    // Click animation
    const handleMouseDown = () => {
      ring.style.width = '32px';
      ring.style.height = '32px';
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(1.4)`;
    };

    const handleMouseUp = () => {
      ring.style.width = '40px';
      ring.style.height = '40px';
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(1)`;
    };

    // Hide cursor outside window
    const hideCursor = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    const showCursor = () => {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    };

    window.addEventListener('mousemove', moveCursor);
    document.addEventListener('mouseover', handleHover);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', hideCursor);
    document.addEventListener('mouseenter', showCursor);

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener('mousemove', moveCursor);
      document.removeEventListener('mouseover', handleHover);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', hideCursor);
      document.removeEventListener('mouseenter', showCursor);
    };
  }, []);

  return (
    <>
      {/* Cursor Dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden md:block"
        style={{
          width: '8px',
          height: '8px',
          borderRadius: '999px',
          background: '#ffffff',
          transform: 'translate(-50%, -50%)',
          transition: 'transform 0.15s ease, opacity 0.2s ease',
          willChange: 'transform',
          mixBlendMode: 'difference',
        }}
      />

      {/* Cursor Ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden md:block"
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '999px',
          border: '1px solid #e9c349',
          background: 'transparent',
          transform: 'translate(-50%, -50%)',
          transition:
            'width .25s ease, height .25s ease, background .25s ease, border-color .25s ease, border-width .25s ease, opacity .2s ease',
          willChange: 'transform',
        }}
      />
    </>
  );
}