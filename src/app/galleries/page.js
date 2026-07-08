'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const categories = ['All', 'Wedding', 'Pre-Wedding', 'Portrait', 'Events', 'Corporate'];

const galleryItems = [
  {
    id: 1, category: 'Wedding', title: 'Ananya & Rohan', subtitle: 'Royal Palace, Udaipur', span: 'md:col-span-2 md:row-span-2',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBELW2ghDMznMt3ZrT_C6hxzZqk0PIq8UJVCpRdVgulsNn-FTzsAf9tEdfYOi6vHFpm5E23toj13g1TC1bvTCuW4mLs3nt2x-noR0f7dWf7eJj-O7xI60Dsv1SfYS20vB9uLe5Da-oP1t-gynzPkf6RdUKtYB5LrpaFjlebZxyM9ZyfbAt-ASR6BwlrQhtrcHTIpY_M-yXRVo26K4VHtApR01bLHuj2my3YfSpKWGVQ9aWO1mqh3K8ecDa22Lpwdb-fn5K6js_hgQ01',
  },
  {
    id: 2, category: 'Portrait', title: 'Priya S.', subtitle: 'Editorial Fashion',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJSSB90onfzPCTxoBt6uj4lbE7_04BotGdeBQ3maU23yuQP_uSzcPsTCY2XZMni5JaqNVhGNcgKcY8V0Mge9Y8oM-qycl4T2ldZx7baksdxXXOwn8sQ17zAdSJ00HeVM7Hql-_yRTSDJTnSowE92CaQWeY4cdfJ-cDKzcH0B14sMPPH5pdsN_Mxx6DyW5He4ykxQRWh5_wfkKreqwj2QYtiEPsiPnDyZ6xvs1-dhhmzjFyVQKrvrJiBvtxmXetqEG3wGy8RTI5h-Ij',
  },
  {
    id: 3, category: 'Pre-Wedding', title: 'Meera & Arjun', subtitle: 'Golden Desert, Jaisalmer', span: 'md:row-span-2',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXR13JU3rlMjwHn5NHzVuPsneLvmlNushTarf4zGF12XQuse6PDz8b5ZENkNemRSu0_rlPvZ_JtdrvCenF0P95-2TglHrxVxKDHV1yNyHwaXafmWe0fO9LkVcvm5qWiiIRua5BLInCdO1KtntZL5V8DMxShxeILQmA0Vh8t8KClNofkDPpXTgZ4N6flbTSGAIzSfC6nVyd4XrMfbnDcIhDdfbtYaiLsuu2_Zxwe2y3VFtRWNmIL-2oXips3TY1BUpWyNzN8lP-tSVP',
  },
  {
    id: 4, category: 'Events', title: 'Baby Shower', subtitle: 'Luxury Hotel, Mumbai',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcfeQxOBOK9iO-NXq5RmeZKtG9KDLxmhgWBQZeZErGIKSyWPgGZt2yW5jTIHjDB4xFNEm3ALFr0nmDVn1dekZzoLU9SuWBjteHWEPYWoiI8WNGHnf37a227QxxYjy7G5Xzh7pN8NZir93nLzvsjRxTffUNQYk4o539gn00nGn10sP6MnWEzgwoSPbgXShdqGfIzBf9-4HjdYkm3jxYaYhoW8E-ym18u2Mj2mWkCwhxt7y-FC9xZitseXW_c2V71k6FbXKoPv2NLkyU',
  },
  {
    id: 5, category: 'Wedding', title: 'Reception Night', subtitle: 'Grand Ballroom, Delhi', span: 'md:col-span-2',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPaxDtIdoVZwG67atPB7BlzSWmuR2rv9hTMLtXIaf_dr4RsnUKwciI6gEKL1aBqJdekhAKX8wock-w4rcQVqjXGLvmuq4Dm2jGXOeNqrTHx1O_1S6kpdmqstV0Ja1awAwtyvOtp2v0vXKdzJnm2MQ1UaAI2JfHY-qTTY3VKBSFQaRCL2JiVZPs3kB-NE-BvtcyGyUVL403TyrC-YlnsRRWOLvWvQVYURaDyaEvQCnvah-Q3R5Aw2d0RXuwN-SIgMCF6eBO8noNXwuk',
  },
  {
    id: 6, category: 'Corporate', title: 'Elite Corp Ltd', subtitle: 'Board Portraits',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8Eu8hc_4u5i4zBUrGHoOkAmsGbl6xKDF1CHFQToSe6-KGqC3kWeRJ3yKhHcBr3S_dnYnvfjJW8hOaXvJ0u7M2DUqsnTcoE6g5IydEG3A2Z_bxbmtj6Ah5K94Bnz7AJwNZQ0aebtmajFaIyRG0dwEbZZ3zuWzxs_H6e4mfu7De0_J6THyrUAB5P1ZHZGhwBSUTOxC3XaTbXy3JYhCzEQ0LFT7su0OoLpSE91VnfcO9QWfCPeH3HXwzyBERyU0EpR7sJlpt20RZBGEp',
  },
  {
    id: 7, category: 'Wedding', title: 'Nisha & Varun', subtitle: 'Beachside Ceremony, Goa',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQlUYs7HXJWFFPJhZ2x82Y8F1zVow1yPCOruf6ipXgwnPHHOmT3eMtMjWNMhTSvBn-_YqAAWpf_N2WVrs1JN0E0YkVixCBBfb3XjOCtjutnRdMz40Tpvwo23xwiVMVQLTnQzWBGRWXb9TK-bUr8_S_AVkLJyb-5NpVsyLW1Kea6-vVqj0qq52f7BxS5pwbMw4LrhY_r59Mt6pzvBKowiM7_Oe_gOrAbbcCVlccrLYW4-ZjQzLcFlOq4gM8BAGBe7UJFI1v1e6JQQgO',
  },
  {
    id: 8, category: 'Pre-Wedding', title: 'Divya & Karan', subtitle: 'Heritage Havelis, Jodhpur', span: 'md:col-span-2',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMyQ2WwVOO9OTUQarEz4thtcMtanMW_MjKMxLKjETlCC7_GABoBdjb7FEv4FjZRMu_ZCr1N4GfzUp6OmAVSp3fJNAH24flp24pZz4D5Tojx0_ZuNcFNSCUJFU7xe0KBo0rXTb2mYi7u5m-DGg3JnNED4twDl1m8NFdDNa5NOh6Kk5-1IRBR3DgR-ivV3GPjxq62lERw8oRvdU4rXHLxG1mfdIwAlIGIwpEvwEKEnDzGwv_8yu9P1cG3B6ySsX3MVc6X6F88dlg5V3Q',
  },
  {
    id: 9, category: 'Events', title: 'Celebration Gala', subtitle: 'Corporate Event',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBYISvg3xkrX18jxDKtEsn8dJfpVLSuBB0JPSjXNS17QIJCdpqej5QENXiFN9s-wcRGnUIj4bcIroes1rIR9JGuo1Ej0ZhSsmdLvrQHWJI8nDE5gDdoYHKhE16JNOI0bVouzbF4BGNsWAnocmfkKAe_pKo_AwcT6KiQBwmRqv0kHTL3aoRG9C-fsuOBbQPf4tbSlV00SULxwzPP9bt8w6eFtoOFE54W3j8rRb1KbQKOpvQgU7xwDF8lz3x1vNoGaD08Odbh7Ja1HG-S',
  },
];

export default function GalleriesPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredId, setHoveredId] = useState(null);
  const [lightbox, setLightbox] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPhotos() {
      try {
        const res = await fetch('/api/photos');
        if (res.ok) {
          const data = await res.json();
          if (data.photos && data.photos.length > 0) {
            setPhotos(data.photos);
          } else {
            // Fall back to original mock items if DB is empty
            setPhotos(galleryItems);
          }
        } else {
          setPhotos(galleryItems);
        }
      } catch (err) {
        console.error('Failed to load photos:', err);
        setPhotos(galleryItems);
      } finally {
        setLoading(false);
      }
    }
    loadPhotos();
  }, []);

  const filtered = activeCategory === 'All'
    ? photos
    : photos.filter((g) => g.category === activeCategory);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Lock scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = lightbox ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [lightbox]);


  return (
    <div className="pt-32">
      {/* Hero */}
      <section className="px-5 md:px-[80px] max-w-[1440px] mx-auto py-24 md:py-32">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="max-w-2xl">
            <span
              className="block mb-6 uppercase tracking-widest"
              style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.4em', color: '#e9c349' }}
            >
              Visual Portfolio
            </span>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#e5e2e1', marginBottom: 16 }}>
              Our <span style={{ fontStyle: 'italic', color: '#e9c349' }}>Gallery</span> of<br />Visual Narratives
            </h1>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, lineHeight: 1.6, color: '#c4c7c7', maxWidth: 480 }}>
              Each frame is a chapter. Each collection, a complete story. Browse our curated archive of work across weddings, portraits, and celebrations.
            </p>
          </div>
          <div className="flex gap-3" style={{ flexShrink: 0 }}>
            <div className="text-center px-6 py-4" style={{ border: '1px solid rgba(233,195,73,0.2)' }}>
              <span style={{ display: 'block', fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 700, color: '#e9c349' }}>850+</span>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', color: '#c4c7c7' }}>STORIES</span>
            </div>
            <div className="text-center px-6 py-4" style={{ border: '1px solid rgba(233,195,73,0.2)' }}>
              <span style={{ display: 'block', fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 700, color: '#e9c349' }}>12+</span>
              <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.1em', color: '#c4c7c7' }}>YEARS</span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-5 md:px-[80px] mb-12">
        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-5 py-2 uppercase tracking-widest transition-all duration-300"
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: '0.1em',
                background: activeCategory === cat ? '#e9c349' : 'transparent',
                color: activeCategory === cat ? '#131313' : '#c4c7c7',
                border: activeCategory === cat ? '1px solid #e9c349' : '1px solid rgba(68,71,72,0.5)',
                cursor: 'pointer',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry-style Gallery Grid */}
      <section className="px-5 md:px-[80px] max-w-[1440px] mx-auto mb-32">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[280px]">
          {filtered.map((item) => {
            const itemId = item._id || item.id;
            const itemImg = item.url || item.img;
            return (
              <div
                key={itemId}
                className={`group relative overflow-hidden cursor-pointer ${item.span || ''}`}
                onMouseEnter={() => setHoveredId(itemId)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setLightbox(item)}
              >
                {/* Image */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                  style={{ backgroundImage: `url('${itemImg}')` }}
                />

                {/* Overlay */}
                <div
                  className="absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: 'linear-gradient(to top, rgba(19,19,19,0.95) 0%, rgba(19,19,19,0.2) 60%, transparent 100%)',
                    opacity: hoveredId === itemId ? 1 : 0.6,
                  }}
                />

                {/* Category badge */}
                <div
                  className="absolute top-4 left-4 px-3 py-1 transition-all duration-300"
                  style={{
                    background: 'rgba(233,195,73,0.15)',
                    border: '1px solid rgba(233,195,73,0.4)',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    color: '#e9c349',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  {item.category.toUpperCase()}
                </div>

                {/* Text overlay */}
                <div
                  className="absolute bottom-0 left-0 right-0 p-6 transform transition-transform duration-500"
                  style={{ transform: hoveredId === itemId ? 'translateY(0)' : 'translateY(8px)' }}
                >
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 22, fontWeight: 600, color: '#e5e2e1', marginBottom: 4 }}>
                    {item.title}
                  </h3>
                  <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349' }}>
                    {item.subtitle}
                  </p>
                </div>

                {/* Zoom icon */}
                <div
                  className="absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{
                    background: 'rgba(233,195,73,0.15)',
                    border: '1px solid rgba(233,195,73,0.4)',
                    backdropFilter: 'blur(8px)',
                    opacity: hoveredId === itemId ? 1 : 0,
                    transform: hoveredId === itemId ? 'scale(1)' : 'scale(0.8)',
                  }}
                >
                  <span className="material-symbols-outlined" style={{ fontSize: 18, color: '#e9c349' }}>zoom_in</span>
                </div>

                {/* Viewfinder corners */}
                {hoveredId === itemId && (
                  <>
                    <div className="viewfinder-corner absolute top-2 left-2 border-t-2 border-l-2" />
                    <div className="viewfinder-corner absolute top-2 right-2 border-t-2 border-r-2" />
                    <div className="viewfinder-corner absolute bottom-2 left-2 border-b-2 border-l-2" />
                    <div className="viewfinder-corner absolute bottom-2 right-2 border-b-2 border-r-2" />
                  </>
                )}
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-32">
            <span className="material-symbols-outlined text-6xl mb-4 block" style={{ color: 'rgba(233,195,73,0.3)' }}>photo_library</span>
            <p style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, color: '#c4c7c7' }}>No galleries in this category yet</p>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="py-40 text-center px-5" style={{ background: '#0e0e0e' }}>
        <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.4em', color: '#e9c349', display: 'block', marginBottom: 24, textTransform: 'uppercase' }}>
          Seen Enough?
        </span>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 700, lineHeight: 1.1, color: '#e5e2e1', marginBottom: 48 }}>
          Let&apos;s Create Your<br /><span style={{ fontStyle: 'italic', color: '#e9c349' }}>Visual Legacy</span>
        </h2>
        <Link
          href="/book"
          className="gold-glow uppercase tracking-widest inline-block transition-all"
          style={{ background: '#e9c349', color: '#313030', padding: '18px 56px', fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em' }}
        >
          Book a Session
        </Link>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-16"
          style={{ background: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(20px)' }}
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-5xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Viewfinder corners */}
            <div className="viewfinder-corner absolute -top-3 -left-3 border-t-2 border-l-2" />
            <div className="viewfinder-corner absolute -top-3 -right-3 border-t-2 border-r-2" />
            <div className="viewfinder-corner absolute -bottom-3 -left-3 border-b-2 border-l-2" />
            <div className="viewfinder-corner absolute -bottom-3 -right-3 border-b-2 border-r-2" />

            <img
              src={lightbox.url || lightbox.img}
              alt={lightbox.title}
              className="w-full max-h-[75vh] object-contain"
            />
            <div className="mt-6 flex justify-between items-end">
              <div>
                <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28, fontWeight: 600, color: '#e5e2e1', marginBottom: 4 }}>{lightbox.title}</h3>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349' }}>{lightbox.subtitle}</p>
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="w-10 h-10 flex items-center justify-center transition-colors"
                style={{ border: '1px solid rgba(233,195,73,0.4)', background: 'transparent' }}
                onMouseEnter={(e) => (e.currentTarget.style.borderColor = '#e9c349')}
                onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'rgba(233,195,73,0.4)')}
              >
                <span className="material-symbols-outlined" style={{ color: '#e9c349', fontSize: 20 }}>close</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
