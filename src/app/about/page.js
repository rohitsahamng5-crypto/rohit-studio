'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const testimonials = [
  { quote: '"Rohit has an uncanny ability to catch the soul of the moment. Our wedding pictures look like frames from a classic Hollywood film. Truly exceptional."', author: '— AMARA & JULIAN' },
  { quote: '"The professional portraits taken for our board of directors exceeded all expectations. Sophisticated, authoritative, and perfectly lit."', author: '— ELITE CORP LTD' },
  { quote: '"His gear and technical knowledge are impressive, but his eye for composition is what makes him a true artist. Simply the best studio in the city."', author: '— DR. VIKRAM S.' },
];

export default function AboutPage() {
  const [testIndex, setTestIndex] = useState(0);

  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
      reveals.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.9) {
          el.classList.add('active');
        }
      });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
    return () => window.removeEventListener('scroll', revealOnScroll);
  }, []);

  return (
    <>
      <div className="pt-32">
        {/* Hero */}
        <section className="px-5 md:px-[80px] max-w-[1440px] mx-auto mb-32 md:mb-40">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7">
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349', display: 'block', marginBottom: 16 }}>
                ESTABLISHED 2012
              </span>
              <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#e5e2e1', marginBottom: 32 }}>
                The Master of <span style={{ fontStyle: 'italic', color: '#e9c349' }}>Light</span> &amp; Shadow
              </h1>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, lineHeight: 1.6, color: '#c4c7c7', maxWidth: 560, marginBottom: 40 }}>
                At Rohit Studio, we don&apos;t just capture images; we archive souls. Our philosophy is rooted in the cinematic tradition of visual storytelling, where every frame is a meticulously crafted masterpiece of composition and emotional resonance.
              </p>
              <div className="flex gap-8 items-center">
                {[{ num: '12+', label: 'YEARS' }, { num: '850+', label: 'STORIES' }, { num: '15+', label: 'AWARDS' }].map((s, i) => (
                  <div key={s.label} className="flex items-center gap-8">
                    {i > 0 && <div style={{ height: 48, width: 1, background: 'rgba(68,71,72,0.3)' }} />}
                    <div className="text-center">
                      <span style={{ display: 'block', fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 600, lineHeight: 1.3, color: '#e9c349' }}>{s.num}</span>
                      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#c4c7c7' }}>{s.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 relative mt-16 md:mt-0">
              <div className="relative z-10 p-4 border" style={{ borderColor: 'rgba(68,71,72,0.3)' }}>
                <div className="viewfinder-corner top-0 left-0 border-t-2 border-l-2" />
                <div className="viewfinder-corner top-0 right-0 border-t-2 border-r-2" />
                <div className="viewfinder-corner bottom-0 left-0 border-b-2 border-l-2" />
                <div className="viewfinder-corner bottom-0 right-0 border-b-2 border-r-2" />
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAd-TfezBBR7oiwWb4NuWbKFZDt04GVKHinuv0ikuPUB-grPFyAVL1DYdVZO2YoSyO9rHKKXyI8mMTOysFMv8xi9Y_Qp54UAm3pfDKzeMazbcwhPx71oXI-RNfzkzS1-JNkcUr2G5qriGn-vm0qs6nIyQ1n-uV8t9iPHLDet3hgvOdxbid0tN_xXaGlU5vM5orYef-wQA2uEYMX1BzOnkFqJThNiLKmqleh5ElLj_XvR5XVJcuenS2yd58gvFj6NsoMoL7UA80hDbKk"
                  alt="Rohit – Master Photographer"
                  className="w-full grayscale brightness-90 hover:brightness-110 transition-all duration-700"
                  style={{ aspectRatio: '4/5', objectFit: 'cover' }}
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 -z-10" style={{ border: '1px solid rgba(233,195,73,0.2)' }} />
            </div>
          </div>
        </section>

        {/* Studio Excellence */}
        <section className="py-32 md:py-40" style={{ background: '#0e0e0e' }}>
          <div className="px-5 md:px-[80px] max-w-[1440px] mx-auto">
            <div className="text-center mb-24">
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 600, lineHeight: 1.3, color: '#e5e2e1', marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                The Studio Excellence
              </h2>
              <div style={{ height: 1, width: 96, background: '#e9c349', margin: '0 auto' }} />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { icon: 'camera_front', title: 'Artistic Vision', desc: 'Beyond technical proficiency, we bring a cinematic eye that finds the extraordinary in the mundane, ensuring every shot tells a compelling narrative.' },
                { icon: 'precision_manufacturing', title: 'Elite Gear', desc: 'Equipped with industry-leading medium format Phase One and Sony Alpha systems, delivering unparalleled detail and dynamic range for large-scale prints.' },
                { icon: 'workspace_premium', title: 'Luxury Experience', desc: 'From the first consultation to the final delivery of handcrafted heirloom albums, every touchpoint is designed for exclusivity and comfort.' },
              ].map((item) => (
                <div key={item.title} className="glass-card p-10 hover:-translate-y-2 transition-transform duration-500">
                  <span className="material-symbols-outlined text-5xl mb-6 block" style={{ color: '#e9c349' }}>{item.icon}</span>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 500, lineHeight: 1.4, color: '#e5e2e1', marginBottom: 16 }}>{item.title}</h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, lineHeight: 1.6, color: '#c4c7c7' }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Bento Grid */}
        <section className="px-5 md:px-[80px] max-w-[1440px] mx-auto py-32 md:py-40">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349', display: 'block', marginBottom: 16 }}>OUR EXPERTISE</span>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 600, lineHeight: 1.3, color: '#e5e2e1' }}>Curated Photographic Services</h2>
            </div>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, lineHeight: 1.6, color: '#c4c7c7', maxWidth: 380, textAlign: 'right' }}>
              Tailored visual solutions for life&apos;s most significant milestones and professional brand identities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6" style={{ minHeight: 600 }}>
            {[
              { title: 'Wedding', sub: 'The Grand Union', span: 'md:col-span-2', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6wF7YuTTHRoRbDpKeTVp1ebpfKAuso33SwMktdbyhCp9S3V0HmzGDEMxRUdatWlACpacHs2od51-nMM6xRsn7tgDMjB48zmSGCObaknvaA4T-X9uTC4OQEydGx7zjNC6GgxuSuNY627vDYPa5jOOFH32GL9QFeV9GvIx5oe-U5Ylo_UOGKHma2MJNGKZfTZyVOSCMOKAUB1OgET82cIkrMgP9WZh3-UbwW-aAPw6Scmf_3dneG7WqUQfRBDUY9QZLooQI7A3RWPg9' },
              { title: 'Portrait', sub: 'Individual Essence', span: 'md:col-span-1', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJSSB90onfzPCTxoBt6uj4lbE7_04BotGdeBQ3maU23yuQP_uSzcPsTCY2XZMni5JaqNVhGNcgKcY8V0Mge9Y8oM-qycl4T2ldZx7baksdxXXOwn8sQ17zAdSJ00HeVM7Hql-_yRTSDJTnSowE92CaQWeY4cdfJ-cDKzcH0B14sMPPH5pdsN_Mxx6DyW5He4ykxQRWh5_wfkKreqwj2QYtiEPsiPnDyZ6xvs1-dhhmzjFyVQKrvrJiBvtxmXetqEG3wGy8RTI5h-Ij' },
              { title: 'Pre-Wedding', sub: 'The Prelude', span: 'md:col-span-1 md:row-span-2', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMyQ2WwVOO9OTUQarEz4thtcMtanMW_MjKMxLKjETlCC7_GABoBdjb7FEv4FjZRMu_ZCr1N4GfzUp6OmAVSp3fJNAH24flp24pZz4D5Tojx0_ZuNcFNSCUJFU7xe0KBo0rXTb2mYi7u5m-DGg3JnNED4twDl1m8NFdDNa5NOh6Kk5-1IRBR3DgR-ivV3GPjxq62lERw8oRvdU4rXHLxG1mfdIwAlIGIwpEvwEKEnDzGwv_8yu9P1cG3B6ySsX3MVc6X6F88dlg5V3Q' },
              { title: 'Corporate', sub: 'Brand Presence', span: 'md:col-span-1', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8Eu8hc_4u5i4zBUrGHoOkAmsGbl6xKDF1CHFQToSe6-KGqC3kWeRJ3yKhHcBr3S_dnYnvfjJW8hOaXvJ0u7M2DUqsnTcoE6g5IydEG3A2Z_bxbmtj6Ah5K94Bnz7AJwNZQ0aebtmajFaIyRG0dwEbZZ3zuWzxs_H6e4mfu7De0_J6THyrUAB5P1ZHZGhwBSUTOxC3XaTbXy3JYhCzEQ0LFT7su0OoLpSE91VnfcO9QWfCPeH3HXwzyBERyU0EpR7sJlpt20RZBGEp' },
              { title: 'Events', sub: 'Baby Shower, Birthday & More', span: 'md:col-span-2', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYISvg3xkrX18jxDKtEsn8dJfpVLSuBB0JPSjXNS17QIJCdpqej5QENXiFN9s-wcRGnUIj4bcIroes1rIR9JGuo1Ej0ZhSsmdLvrQHWJI8nDE5gDdoYHKhE16JNOI0bVouzbF4BGNsWAnocmfkKAe_pKo_AwcT6KiQBwmRqv0kHTL3aoRG9C-fsuOBbQPf4tbSlV00SULxwzPP9bt8w6eFtoOFE54W3j8rRb1KbQKOpvQgU7xwDF8lz3x1vNoGaD08Odbh7Ja1HG-S' },
            ].map((item) => (
              <div key={item.title} className={`${item.span} group relative overflow-hidden`} style={{ minHeight: 280 }}>
                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" style={{ backgroundImage: `url('${item.img}')` }} />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #131313 0%, rgba(19,19,19,0.2) 50%, transparent 100%)' }} />
                <div className="absolute bottom-8 left-8">
                  <h4 style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 500, lineHeight: 1.4, color: '#e5e2e1', marginBottom: 8 }}>{item.title}</h4>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349' }}>{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-32 md:py-40 border-y" style={{ borderColor: 'rgba(68,71,72,0.1)' }}>
          <div className="px-5 md:px-[80px] max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
              <div>
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349', display: 'block', marginBottom: 16 }}>CLIENT VOICES</span>
                <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 600, lineHeight: 1.3, color: '#e5e2e1', marginBottom: 32 }}>Testimonials of Trust</h2>
                <div className="flex gap-4">
                  <button
                    onClick={() => setTestIndex((i) => (i - 1 + testimonials.length) % testimonials.length)}
                    className="w-12 h-12 flex items-center justify-center transition-colors"
                    style={{ border: '1px solid #444748' }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#e9c349')}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#444748')}
                  >
                    <span className="material-symbols-outlined" style={{ color: '#e5e2e1' }}>arrow_back</span>
                  </button>
                  <button
                    onClick={() => setTestIndex((i) => (i + 1) % testimonials.length)}
                    className="w-12 h-12 flex items-center justify-center transition-colors"
                    style={{ border: '1px solid #444748' }}
                    onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#e9c349')}
                    onMouseLeave={(e) => (e.currentTarget.style.borderColor = '#444748')}
                  >
                    <span className="material-symbols-outlined" style={{ color: '#e5e2e1' }}>arrow_forward</span>
                  </button>
                </div>
              </div>
              <div className="overflow-hidden">
                <div className="transition-all duration-700">
                  <p style={{ fontStyle: 'italic', fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 500, lineHeight: 1.4, color: '#e5e2e1', marginBottom: 24 }}>
                    {testimonials[testIndex].quote}
                  </p>
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349' }}>
                    {testimonials[testIndex].author}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative py-40 overflow-hidden text-center px-5">
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 700, lineHeight: 1.1, color: '#e5e2e1', marginBottom: 48 }}>
            Book Your Memories Today
          </h2>
          <Link
            href="/contact"
            className="gold-glow uppercase tracking-widest transition-all duration-500 inline-block"
            style={{ background: '#e9c349', color: '#313030', padding: '20px 48px', fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em' }}
          >
            GET IN TOUCH
          </Link>
        </section>
      </div>
    </>
  );
}
