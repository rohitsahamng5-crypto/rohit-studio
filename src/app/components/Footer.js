'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full py-16 border-t" style={{ background: '#0e0e0e', borderColor: 'rgba(68,71,72,0.2)' }}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-5 md:px-[80px] max-w-[1440px] mx-auto items-start">
        {/* Brand */}
        <div className="flex flex-col gap-6">
          <span
            className="uppercase tracking-widest"
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, color: '#e9c349' }}
          >
            ROHIT STUDIO
          </span>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#c4c7c7', maxWidth: 280, lineHeight: 1.6 }}>
            Mastering the art of visual storytelling for the most significant moments of your life.
          </p>
        </div>

        {/* Connect */}
        <div className="flex flex-col gap-4">
          <span
            className="uppercase tracking-widest mb-2"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, color: '#e9c349', letterSpacing: '0.1em' }}
          >
            Connect
          </span>
          <div className="flex flex-col gap-3">
            {['Instagram', 'Facebook', 'WhatsApp'].map((s) => (
              <a
                key={s}
                href="#"
                style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#c4c7c7', transition: 'color 0.3s' }}
                onMouseEnter={(e) => (e.target.style.color = '#e9c349')}
                onMouseLeave={(e) => (e.target.style.color = '#c4c7c7')}
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col gap-4">
          <span
            className="uppercase tracking-widest mb-2"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, color: '#e9c349', letterSpacing: '0.1em' }}
          >
            Legal
          </span>
          <div className="flex flex-col gap-3">
            {['Terms of Service', 'Privacy Policy'].map((l) => (
              <a
                key={l}
                href="#"
                style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#c4c7c7', transition: 'color 0.3s' }}
                onMouseEnter={(e) => (e.target.style.color = '#e9c349')}
                onMouseLeave={(e) => (e.target.style.color = '#c4c7c7')}
              >
                {l}
              </a>
            ))}
          </div>
          <p
            className="mt-8"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: 10, color: 'rgba(196,199,199,0.5)', letterSpacing: '0.1em' }}
          >
            © 2024 ROHIT STUDIO. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}
