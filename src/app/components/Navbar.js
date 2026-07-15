'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const navLinks = [
  { href: '/', label: 'Portfolio' },
  { href: '/services', label: 'Services' },
  { href: '/galleries', label: 'Galleries' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50" style={{ background: 'rgba(19,19,19,0.8)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(68,71,72,0.3)' }}>
      <div className="flex justify-between items-center h-20 max-w-[1440px] mx-auto px-5 md:px-[80px]">
        {/* Logo */}
        <Link
          href="/"
          className="text-[#e9c349] uppercase tracking-widest font-semibold"
          style={{ fontFamily: 'Playfair Display, serif', fontSize: 24 }}
        >
          <Image src={'https://res.cloudinary.com/jevid619/image/upload/v1783617975/copy_of_chatgpt_image_jul_9_2026_10_47_40_pm_pju6tj.png'} height={100} width={100}/>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="uppercase tracking-widest transition-colors duration-300"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.1em',
                color: pathname === href ? '#e9c349' : '#c4c7c7',
                borderBottom: pathname === href ? '1px solid #e9c349' : 'none',
                paddingBottom: pathname === href ? 4 : 0,
              }}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Book Now CTA */}
        <Link
          href="/book"
          className="gold-glow uppercase tracking-widest transition-all duration-300 active:scale-95 hidden md:block"
          style={{
            background: '#e9c349',
            color: '#313030',
            padding: '8px 24px',
            fontFamily: 'Inter, sans-serif',
            fontSize: 12,
            fontWeight: 600,
            letterSpacing: '0.1em',
          }}
        >
          Book Now
        </Link>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-[#e9c349]"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined">{menuOpen ? 'close' : 'menu'}</span>
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden px-5 pb-6 flex flex-col gap-4 border-t border-[#444748]/30 pt-4" style={{ background: '#131313' }}>
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="uppercase tracking-widest"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: '0.1em',
                color: pathname === href ? '#e9c349' : '#c4c7c7',
              }}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/book"
            onClick={() => setMenuOpen(false)}
            className="inline-block gold-glow uppercase tracking-widest mt-2"
            style={{
              background: '#e9c349',
              color: '#313030',
              padding: '10px 24px',
              fontFamily: 'Inter, sans-serif',
              fontSize: 12,
              fontWeight: 600,
              letterSpacing: '0.1em',
              textAlign: 'center',
            }}
          >
            Book Now
          </Link>
        </div>
      )}
    </nav>
  );
}
