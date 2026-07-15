'use client';

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const onMove = (e) => {
      dot.style.left = e.clientX - 4 + 'px';
      dot.style.top = e.clientY - 4 + 'px';
      ring.style.left = e.clientX - 20 + 'px';
      ring.style.top = e.clientY - 20 + 'px';
    };

    const onEnter = (e) => {
      if (
        e.target.tagName === 'A' ||
        e.target.tagName === 'BUTTON' ||
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'TEXTAREA' ||
        e.target.tagName === 'SELECT'
      ) {
        ring.style.width = '60px';
        ring.style.height = '60px';
        ring.style.left = e.clientX - 30 + 'px';
        ring.style.top = e.clientY - 30 + 'px';
        ring.style.backgroundColor = 'rgba(233,195,73,0.1)';
      }
    };

    const onLeave = () => {
      ring.style.width = '40px';
      ring.style.height = '40px';
      ring.style.backgroundColor = 'transparent';
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed z-[9999] pointer-events-none hidden md:block"
        style={{
          width: 30,
          height: 30,
          background: 'white',
          borderRadius: '50%',
          transition: 'transform 0.1s',
          transform: 'translate(-50%,-50%)',
        }}
      />
      <div
        ref={ringRef}
        className="fixed z-[9998] pointer-events-none hidden md:block"
        style={{
          width: 40,
          height: 40,
          border: '1px solid #e9c349',
          borderRadius: '50%',
          transition: 'transform 0.2s cubic-bezier(0.23,1,0.32,1), width 0.3s, height 0.3s, background-color 0.3s',
          transform: 'translate(-50%,-50%)',
        }}
      />
    </>
  );
}
