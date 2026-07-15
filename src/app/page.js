'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  const heroRef = useRef(null);

  useEffect(() => {
    // Scroll reveal
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
      reveals.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.9) {
          el.classList.add('active');
        }
      });
    };
    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('load', revealOnScroll);
    revealOnScroll();
    return () => {
      window.removeEventListener('scroll', revealOnScroll);
      window.removeEventListener('load', revealOnScroll);
    };
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBELW2ghDMznMt3ZrT_C6hxzZqk0PIq8UJVCpRdVgulsNn-FTzsAf9tEdfYOi6vHFpm5E23toj13g1TC1bvTCuW4mLs3nt2x-noR0f7dWf7eJj-O7xI60Dsv1SfYS20vB9uLe5Da-oP1t-gynzPkf6RdUKtYB5LrpaFjlebZxyM9ZyfbAt-ASR6BwlrQhtrcHTIpY_M-yXRVo26K4VHtApR01bLHuj2my3YfSpKWGVQ9aWO1mqh3K8ecDa22Lpwdb-fn5K6js_hgQ01')",
              transition: 'transform 10000ms',
            }}
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #131313 0%, transparent 50%, rgba(19,19,19,0.4) 100%)' }} />
        </div>

        <div className="relative z-10 text-center px-5">
          <div className="reveal active mb-4">
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.4em', color: '#e9c349' }}>
              W PHOTOGRAPHY
            </span>
          </div>
          <h1
            className="reveal active mb-6"
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#e5e2e1' }}
          >
            Capturing Moments,<br />Crafting Memories
          </h1>
          <div className="reveal active flex flex-col md:flex-row gap-6 justify-center items-center mt-12">
            <Link
              href="/book"
              className="w-full md:w-auto gold-glow uppercase tracking-widest transition-all duration-300"
              style={{ background: '#e9c349', color: '#313030', padding: '16px 40px', fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textAlign: 'center' }}
            >
              Book Now
            </Link>
            <Link
              href="/galleries"
              className="w-full md:w-auto uppercase tracking-widest transition-all duration-300"
              style={{ border: '1px solid #e9c349', color: '#e9c349', padding: '16px 40px', fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textAlign: 'center' }}
            >
              View Gallery
            </Link>
          </div>
        </div>

        {/* Viewfinder corners */}
        <div className="viewfinder-corner absolute top-32 left-[80px] border-t-2 border-l-2" />
        <div className="viewfinder-corner absolute top-32 right-[80px] border-t-2 border-r-2" />
        <div className="viewfinder-corner absolute bottom-32 left-[80px] border-b-2 border-l-2" />
        <div className="viewfinder-corner absolute bottom-32 right-[80px] border-b-2 border-r-2" />
      </section>

      {/* Services Section */}
      <section className="py-32 px-5 md:px-[80px] max-w-[1440px] mx-auto overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 600, lineHeight: 1.3, color: '#e5e2e1', marginBottom: 16 }}>Our Services</h2>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, lineHeight: 1.6, color: '#c4c7c7', maxWidth: 420 }}>
              Experience the perfect blend of technical mastery and artistic vision across our specialized photography offerings.
            </p>
          </div>
          <div className="h-px flex-grow hidden md:block mx-12" style={{ background: 'rgba(68,71,72,0.3)' }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { icon: 'calendar_month', title: 'Booking', desc: 'Secure your date and start planning your visual legacy with us.', cta: 'Reserve', href: '/book' },
            { icon: 'contact_support', title: 'Contact', desc: 'Reach out for custom packages and personal consultations.', cta: 'Get in touch', href: '/contact' },
            { icon: 'photo_library', title: 'Galleries', desc: 'Explore our curated collection of love stories and celebrations.', cta: 'View Gallery', href: '/galleries' },
            { icon: 'auto_awesome', title: 'About', desc: 'Meet the visionaries behind Rohit Studio and our philosophy.', cta: 'Our Story', href: '/about' },
          ].map((item, i) => (
            <Link key={item.title} href={item.href}>
              <div
                className="reveal glass-card p-10 flex flex-col gap-8 group cursor-pointer transition-all duration-500 h-full"
                style={{ transitionDelay: `${i * 100}ms` }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'rgba(233,195,73,0.5)')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(233,195,73,0.1)')}
              >
                <span className="material-symbols-outlined text-4xl" style={{ color: '#e9c349' }}>{item.icon}</span>
                <div>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 500, lineHeight: 1.4, color: '#e5e2e1', marginBottom: 8 }}>{item.title}</h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, lineHeight: 1.6, color: '#c4c7c7' }}>{item.desc}</p>
                </div>
                <span
                  className="flex items-center gap-2 uppercase tracking-widest transition-transform duration-300 group-hover:translate-x-2"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349' }}
                >
                  {item.cta}
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-32 px-5 md:px-[80px]" style={{ background: '#0e0e0e' }}>
        <div className="max-w-[1440px] mx-auto">
          <div className="text-center mb-24">
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349', textTransform: 'uppercase' }}>The Collection</span>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(32px, 4vw, 64px)', fontWeight: 700, lineHeight: 1.1, color: '#e5e2e1', marginTop: 16 }}>Visual Narratives</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {[
              {
                title: 'Wedding',
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQlUYs7HXJWFFPJhZ2x82Y8F1zVow1yPCOruf6ipXgwnPHHOmT3eMtMjWNMhTSvBn-_YqAAWpf_N2WVrs1JN0E0YkVixCBBfb3XjOCtjutnRdMz40Tpvwo23xwiVMVQLTnQzWBGRWXb9TK-bUr8_S_AVkLJyb-5NpVsyLW1Kea6-vVqj0qq52f7BxS5pwbMw4LrhY_r59Mt6pzvBKowiM7_Oe_gOrAbbcCVlccrLYW4-ZjQzLcFlOq4gM8BAGBe7UJFI1v1e6JQQgO',
                offset: false,
              },
              {
                title: 'Pre-Wedding',
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXR13JU3rlMjwHn5NHzVuPsneLvmlNushTarf4zGF12XQuse6PDz8b5ZENkNemRSu0_rlPvZ_JtdrvCenF0P95-2TglHrxVxKDHV1yNyHwaXafmWe0fO9LkVcvm5qWiiIRua5BLInCdO1KtntZL5V8DMxShxeILQmA0Vh8t8KClNofkDPpXTgZ4N6flbTSGAIzSfC6nVyd4XrMfbnDcIhDdfbtYaiLsuu2_Zxwe2y3VFtRWNmIL-2oXips3TY1BUpWyNzN8lP-tSVP',
                offset: true,
              },
              {
                title: 'Baby Shower',
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcfeQxOBOK9iO-NXq5RmeZKtG9KDLxmhgWBQZeZErGIKSyWPgGZt2yW5jTIHjDB4xFNEm3ALFr0nmDVn1dekZzoLU9SuWBjteHWEPYWoiI8WNGHnf37a227QxxYjy7G5Xzh7pN8NZir93nLzvsjRxTffUNQYk4o539gn00nGn10sP6MnWEzgwoSPbgXShdqGfIzBf9-4HjdYkm3jxYaYhoW8E-ym18u2Mj2mWkCwhxt7y-FC9xZitseXW_c2V71k6FbXKoPv2NLkyU',
                offset: false,
              },
              {
                title: 'Reception',
                img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPaxDtIdoVZwG67atPB7BlzSWmuR2rv9hTMLtXIaf_dr4RsnUKwciI6gEKL1aBqJdekhAKX8wock-w4rcQVqjXGLvmuq4Dm2jGXOeNqrTHx1O_1S6kpdmqstV0Ja1awAwtyvOtp2v0vXKdzJnm2MQ1UaAI2JfHY-qTTY3VKBSFQaRCL2JiVZPs3kB-NE-BvtcyGyUVL403TyrC-YlnsRRWOLvWvQVYURaDyaEvQCnvah-Q3R5Aw2d0RXuwN-SIgMCF6eBO8noNXwuk',
                offset: true,
              },
            ].map(({ title, img, offset }) => (
              <div
                key={title}
                className={`reveal group relative overflow-hidden ${offset ? 'md:mt-24' : ''}`}
                style={{ aspectRatio: '4/5' }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{ backgroundImage: `url('${img}')` }}
                />
                <div className="absolute inset-0 opacity-80 transition-opacity duration-500 group-hover:opacity-100" style={{ background: 'linear-gradient(to top, #131313, transparent)' }} />
                <div className="absolute inset-0 border p-8 flex flex-col justify-end items-start" style={{ borderColor: 'rgba(68,71,72,0.2)' }}>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 600, lineHeight: 1.3, color: 'white', marginBottom: 16 }}>{title}</h3>
                  <button
                    className="uppercase tracking-widest transition-all duration-500 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0"
                    style={{ background: '#e9c349', color: '#313030', padding: '12px 32px', fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em' }}
                  >
                    View Gallery
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 text-center px-5">
        <div className="reveal">
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 700, lineHeight: 1.1, color: '#e5e2e1', marginBottom: 48 }}>
            Let&apos;s Create Something<br />
            <span style={{ fontStyle: 'italic', color: '#e9c349' }}>Extraordinary</span>
          </h2>
          <div className="flex flex-col md:flex-row gap-8 justify-center">
            <Link
              href="/book"
              className="inline-block uppercase tracking-widest transition-all hover:text-[#e9c349]"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e5e2e1', borderBottom: '1px solid #e9c349', paddingBottom: 8 }}
            >
              Start Your Project
            </Link>
            <Link
              href="/about"
              className="inline-block uppercase tracking-widest transition-all hover:text-[#e9c349]"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e5e2e1', borderBottom: '1px solid #e9c349', paddingBottom: 8 }}
            >
              View Our Awards
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
