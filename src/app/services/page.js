'use client';

import Link from 'next/link';
import { useEffect } from 'react';

const packages = [
  {
    tier: 'ESSENTIAL',
    name: 'The Prelude',
    price: '₹85,000',
    duration: '6 Hours',
    description: 'Perfect for intimate ceremonies and small gatherings, capturing the essential moments with cinematic precision.',
    features: [
      '1 Lead Photographer',
      '6 Hours of Coverage',
      '300+ Edited Images',
      'Online Gallery',
      'Print Release License',
    ],
    highlight: false,
  },
  {
    tier: 'SIGNATURE',
    name: 'The Grand Union',
    price: '₹1,65,000',
    duration: '10 Hours',
    description: 'Our most popular package — a full day of cinematic storytelling for your most precious celebration.',
    features: [
      '2 Lead Photographers',
      '10 Hours of Coverage',
      '600+ Edited Images',
      'Online Gallery',
      'Engagement Session',
      'Premium Print Album',
      'Same-Day Sneak Peek',
    ],
    highlight: true,
  },
  {
    tier: 'PRESTIGE',
    name: 'The Legacy',
    price: '₹2,80,000',
    duration: 'Multi-Day',
    description: 'The ultimate experience. From pre-wedding rituals to reception — every moment documented like a feature film.',
    features: [
      '3 Photographers + Videographer',
      'Multi-Day Coverage',
      '1000+ Edited Images',
      '4K Cinematic Video',
      'Heirloom Album (40 pages)',
      'Priority Delivery',
      'Dedicated Studio Liaison',
      'Print Credits Included',
    ],
    highlight: false,
  },
];

const services = [
  {
    icon: 'favorite',
    title: 'Wedding Photography',
    desc: 'From the intimate ceremony to the grand reception, we document every chapter of your love story. Our cinematic approach turns your wedding day into a timeless narrative.',
    tags: ['CEREMONY', 'RECEPTION', 'PORTRAITS'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBELW2ghDMznMt3ZrT_C6hxzZqk0PIq8UJVCpRdVgulsNn-FTzsAf9tEdfYOi6vHFpm5E23toj13g1TC1bvTCuW4mLs3nt2x-noR0f7dWf7eJj-O7xI60Dsv1SfYS20vB9uLe5Da-oP1t-gynzPkf6RdUKtYB5LrpaFjlebZxyM9ZyfbAt-ASR6BwlrQhtrcHTIpY_M-yXRVo26K4VHtApR01bLHuj2my3YfSpKWGVQ9aWO1mqh3K8ecDa22Lpwdb-fn5K6js_hgQ01',
  },
  {
    icon: 'photo_camera',
    title: 'Pre-Wedding Shoots',
    desc: 'A romantic prelude to your big day. We scout iconic and intimate locations to create a series of editorial-quality images that tell the beginning of your story.',
    tags: ['OUTDOOR', 'STUDIO', 'DESTINATION'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXR13JU3rlMjwHn5NHzVuPsneLvmlNushTarf4zGF12XQuse6PDz8b5ZENkNemRSu0_rlPvZ_JtdrvCenF0P95-2TglHrxVxKDHV1yNyHwaXafmWe0fO9LkVcvm5qWiiIRua5BLInCdO1KtntZL5V8DMxShxeILQmA0Vh8t8KClNofkDPpXTgZ4N6flbTSGAIzSfC6nVyd4XrMfbnDcIhDdfbtYaiLsuu2_Zxwe2y3VFtRWNmIL-2oXips3TY1BUpWyNzN8lP-tSVP',
  },
  {
    icon: 'face',
    title: 'Portrait Photography',
    desc: 'Whether personal branding, editorial, or fine-art portraiture — we create images that capture your authentic essence with dramatic, high-end lighting.',
    tags: ['PERSONAL BRANDING', 'EDITORIAL', 'FINE ART'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJSSB90onfzPCTxoBt6uj4lbE7_04BotGdeBQ3maU23yuQP_uSzcPsTCY2XZMni5JaqNVhGNcgKcY8V0Mge9Y8oM-qycl4T2ldZx7baksdxXXOwn8sQ17zAdSJ00HeVM7Hql-_yRTSDJTnSowE92CaQWeY4cdfJ-cDKzcH0B14sMPPH5pdsN_Mxx6DyW5He4ykxQRWh5_wfkKreqwj2QYtiEPsiPnDyZ6xvs1-dhhmzjFyVQKrvrJiBvtxmXetqEG3wGy8RTI5h-Ij',
  },
  {
    icon: 'cake',
    title: 'Events & Celebrations',
    desc: 'Baby showers, birthdays, anniversaries, and milestone events — documented with the same luxury treatment as our finest weddings.',
    tags: ['BABY SHOWER', 'BIRTHDAY', 'ANNIVERSARY'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcfeQxOBOK9iO-NXq5RmeZKtG9KDLxmhgWBQZeZErGIKSyWPgGZt2yW5jTIHjDB4xFNEm3ALFr0nmDVn1dekZzoLU9SuWBjteHWEPYWoiI8WNGHnf37a227QxxYjy7G5Xzh7pN8NZir93nLzvsjRxTffUNQYk4o539gn00nGn10sP6MnWEzgwoSPbgXShdqGfIzBf9-4HjdYkm3jxYaYhoW8E-ym18u2Mj2mWkCwhxt7y-FC9xZitseXW_c2V71k6FbXKoPv2NLkyU',
  },
  {
    icon: 'business_center',
    title: 'Corporate Photography',
    desc: 'Elevate your brand identity with premium corporate photography. Headshots, team portraits, product shoots, and event coverage for discerning businesses.',
    tags: ['HEADSHOTS', 'TEAM PORTRAITS', 'PRODUCT'],
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8Eu8hc_4u5i4zBUrGHoOkAmsGbl6xKDF1CHFQToSe6-KGqC3kWeRJ3yKhHcBr3S_dnYnvfjJW8hOaXvJ0u7M2DUqsnTcoE6g5IydEG3A2Z_bxbmtj6Ah5K94Bnz7AJwNZQ0aebtmajFaIyRG0dwEbZZ3zuWzxs_H6e4mfu7De0_J6THyrUAB5P1ZHZGhwBSUTOxC3XaTbXy3JYhCzEQ0LFT7su0OoLpSE91VnfcO9QWfCPeH3HXwzyBERyU0EpR7sJlpt20RZBGEp',
  },
];

export default function ServicesPage() {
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
    <div className="pt-32">
      {/* Hero */}
      <section className="px-5 md:px-[80px] max-w-[1440px] mx-auto py-24 md:py-32">
        <div className="max-w-3xl">
          <span
            className="block mb-6 uppercase tracking-widest"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.4em', color: '#e9c349' }}
          >
            What We Offer
          </span>
          <h1
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#e5e2e1', marginBottom: 24 }}
          >
            Photography Services Crafted for{' '}
            <span style={{ fontStyle: 'italic', color: '#e9c349' }}>Excellence</span>
          </h1>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, lineHeight: 1.6, color: '#c4c7c7', maxWidth: 560 }}>
            Each service is a curated experience, not just a package. We tailor every session to your unique vision, ensuring that the final images are nothing short of extraordinary.
          </p>
        </div>
      </section>

      {/* Divider */}
      <div style={{ height: 1, background: 'rgba(68,71,72,0.3)', margin: '0 80px' }} />

      {/* Services List */}
      <section className="px-5 md:px-[80px] max-w-[1440px] mx-auto py-24">
        <div className="flex flex-col gap-24">
          {services.map((svc, idx) => (
            <div
              key={svc.title}
              className={`reveal grid grid-cols-1 md:grid-cols-2 gap-16 items-center ${idx % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}
            >
              {/* Text */}
              <div>
                <span className="material-symbols-outlined text-5xl mb-6 block" style={{ color: '#e9c349' }}>{svc.icon}</span>
                <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 600, lineHeight: 1.3, color: '#e5e2e1', marginBottom: 16 }}>
                  {svc.title}
                </h2>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, lineHeight: 1.6, color: '#c4c7c7', marginBottom: 24 }}>
                  {svc.desc}
                </p>
                <div className="flex flex-wrap gap-3 mb-10">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1"
                      style={{ border: '1px solid rgba(233,195,73,0.3)', fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349' }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href="/book"
                  className="inline-flex items-center gap-3 uppercase tracking-widest transition-all duration-300 group"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e5e2e1' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#e9c349')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#e5e2e1')}
                >
                  Book This Service
                  <span className="material-symbols-outlined transform group-hover:translate-x-2 transition-transform" style={{ color: '#e9c349' }}>arrow_forward</span>
                </Link>
              </div>

              {/* Image */}
              <div className="group relative overflow-hidden" style={{ aspectRatio: '4/3' }}>
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{ backgroundImage: `url('${svc.img}')` }}
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(19,19,19,0.3) 0%, transparent 100%)' }} />
                {/* Viewfinder corners */}
                <div className="viewfinder-corner absolute top-4 left-4 border-t-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="viewfinder-corner absolute top-4 right-4 border-t-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="viewfinder-corner absolute bottom-4 left-4 border-b-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="viewfinder-corner absolute bottom-4 right-4 border-b-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      {/* <section className="py-32 md:py-40" style={{ background: '#0e0e0e' }}>
        <div className="px-5 md:px-[80px] max-w-[1440px] mx-auto">
          <div className="text-center mb-24">
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.4em', color: '#e9c349', display: 'block', marginBottom: 16, textTransform: 'uppercase' }}>
              Investment
            </span>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 700, lineHeight: 1.1, color: '#e5e2e1' }}>
              Curated Packages
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className="relative flex flex-col p-10 transition-all duration-500 hover:-translate-y-2"
                style={{
                  background: pkg.highlight ? 'rgba(233,195,73,0.05)' : 'rgba(26,26,26,0.6)',
                  border: pkg.highlight ? '1px solid rgba(233,195,73,0.5)' : '1px solid rgba(68,71,72,0.3)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                {pkg.highlight && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1"
                    style={{ background: '#e9c349', fontFamily: 'Inter, sans-serif', fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: '#131313', whiteSpace: 'nowrap' }}
                  >
                    MOST POPULAR
                  </div>
                )}

                <div className="mb-8">
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.15em', color: '#e9c349', display: 'block', marginBottom: 8 }}>
                    {pkg.tier}
                  </span>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28, fontWeight: 600, lineHeight: 1.3, color: '#e5e2e1', marginBottom: 8 }}>
                    {pkg.name}
                  </h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, lineHeight: 1.6, color: '#c4c7c7' }}>{pkg.description}</p>
                </div>

                <div className="mb-8 pb-8" style={{ borderBottom: '1px solid rgba(68,71,72,0.3)' }}>
                  <span style={{ fontFamily: 'Playfair Display, serif', fontSize: 40, fontWeight: 700, color: '#e9c349' }}>{pkg.price}</span>
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#c4c7c7', marginLeft: 8 }}>/ {pkg.duration}</span>
                </div>

                <ul className="flex flex-col gap-4 flex-1 mb-10">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-base" style={{ color: '#e9c349' }}>check_circle</span>
                      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 15, color: '#c4c7c7' }}>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/book"
                  className="gold-glow uppercase tracking-widest text-center transition-all duration-300 block"
                  style={{
                    background: pkg.highlight ? '#e9c349' : 'transparent',
                    color: pkg.highlight ? '#313030' : '#e9c349',
                    border: pkg.highlight ? 'none' : '1px solid #e9c349',
                    padding: '14px 32px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                  }}
                >
                  Book This Package
                </Link>
              </div>
            ))}
          </div>

          <p className="text-center mt-12" style={{ fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#c4c7c7' }}>
            All packages are customisable. <Link href="/contact" style={{ color: '#e9c349', borderBottom: '1px solid rgba(233,195,73,0.3)' }}>Contact us</Link> for bespoke pricing.
          </p>
        </div>
      </section> */}

      {/* Process Section */}
      <section className="px-5 md:px-[80px] max-w-[1440px] mx-auto py-32 md:py-40">
        <div className="text-center mb-24">
          <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.4em', color: '#e9c349', display: 'block', marginBottom: 16, textTransform: 'uppercase' }}>
            How We Work
          </span>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(32px, 4vw, 56px)', fontWeight: 700, lineHeight: 1.1, color: '#e5e2e1' }}>
            The Studio Process
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { step: '01', title: 'Consultation', desc: 'A private discovery call to understand your vision, timeline, and unique requirements.' },
            { step: '02', title: 'Planning', desc: 'We scout locations, plan lighting, and design a shot list around your story.' },
            { step: '03', title: 'The Session', desc: 'On the day, we blend into your celebration — capturing raw, authentic emotion.' },
            { step: '04', title: 'Delivery', desc: 'Hand-curated edits delivered in a private online gallery within 4–6 weeks.' },
          ].map((p, i) => (
            <div key={p.step} className="reveal relative pl-8" style={{ transitionDelay: `${i * 100}ms` }}>
              <div
                className="absolute left-0 top-0 w-px h-full"
                style={{ background: i === 0 ? '#e9c349' : 'rgba(68,71,72,0.3)' }}
              />
              <span style={{ fontFamily: 'Playfair Display, serif', fontSize: 48, fontWeight: 700, color: 'rgba(233,195,73,0.15)', display: 'block', lineHeight: 1, marginBottom: 12 }}>
                {p.step}
              </span>
              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 600, color: '#e5e2e1', marginBottom: 12 }}>{p.title}</h3>
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 16, lineHeight: 1.6, color: '#c4c7c7' }}>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-40 text-center px-5">
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 700, lineHeight: 1.1, color: '#e5e2e1', marginBottom: 48 }}>
          Ready to Begin Your <span style={{ fontStyle: 'italic', color: '#e9c349' }}>Story</span>?
        </h2>
        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <Link
            href="/book"
            className="gold-glow uppercase tracking-widest inline-block transition-all"
            style={{ background: '#e9c349', color: '#313030', padding: '16px 48px', fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em' }}
          >
            Book a Session
          </Link>
          <Link
            href="/contact"
            className="uppercase tracking-widest inline-block transition-all"
            style={{ border: '1px solid #e9c349', color: '#e9c349', padding: '16px 48px', fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em' }}
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
