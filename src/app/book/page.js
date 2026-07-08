'use client';

import { useState } from 'react';

const inputCls = 'peer block w-full bg-transparent border-0 border-b py-3 px-0 text-on-surface focus:outline-none transition-all font-body-md';

function FloatingInput({ id, label, type = 'text', required }) {
  return (
    <div className="relative">
      <input
        id={id}
        name={id}
        type={type}
        placeholder=" "
        required={required}
        className={inputCls}
        style={{ borderBottomColor: '#444748', color: '#e5e2e1', fontFamily: 'Inter, sans-serif', fontSize: 16 }}
        onFocus={(e) => (e.target.style.borderBottomColor = '#e9c349')}
        onBlur={(e) => (e.target.style.borderBottomColor = '#444748')}
      />
      <label
        htmlFor={id}
        className="absolute top-3 left-0 origin-[0] -translate-y-6 scale-75 transform uppercase pointer-events-none duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75"
        style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#c4c7c7' }}
      >
        {label}
      </label>
    </div>
  );
}

export default function BookPage() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const form = e.target;

    const data = {
      name: form.name.value,
      phone: form.phone.value,
      email: form.email.value,
      eventType: form.event_type.value,
      date: form.date.value,
      location: form.location.value,
      message: form.message.value,
    };

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Something went wrong');
      setSubmitting(false);
      setSubmitted(true);
      form.reset();
      setTimeout(() => setSubmitted(false), 6000);
    } catch (err) {
      setSubmitting(false);
      setError(err.message);
    }
  };


  return (
    <main className="pt-32 pb-24 px-5 md:px-[80px] max-w-[1440px] mx-auto min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

        {/* Left Sidebar */}
        <div className="lg:col-span-5 space-y-12 lg:sticky lg:top-32">
          <div>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(40px, 4vw, 64px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#e5e2e1', marginBottom: 24 }}>
              Capture Your <span style={{ color: '#e9c349', fontStyle: 'italic' }}>Legacy</span>.
            </h1>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, lineHeight: 1.6, color: '#c4c7c7', maxWidth: 400 }}>
              Our lens transforms fleeting moments into timeless art. Secure your date for an exclusive cinematic photography experience.
            </p>
          </div>

          {/* Featured Image with Viewfinder */}
          <div className="relative group">
            <div className="viewfinder-corner top-0 left-0 border-t-2 border-l-2" />
            <div className="viewfinder-corner top-0 right-0 border-t-2 border-r-2" />
            <div className="viewfinder-corner bottom-0 left-0 border-b-2 border-l-2" />
            <div className="viewfinder-corner bottom-0 right-0 border-b-2 border-r-2" />
            <div className="overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000" style={{ aspectRatio: '4/5' }}>
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4E2ANNCORtw2NYAzrv5E9c4CPLzr3uDHdJbkrNLG7SeXa_pwyfLroqBDG2AIHrXdCf5DfNvMguRdxoIM-TnORMOWMP8M60U57aWhyDCwCKR00SHIFMHG9qDp23GD89JDindlVtN2BgvQEu7jEL70srNigUmPU5zu8b5p58edKxbUj1DswMp8Oaw-eWPztwCD_mKpxsZzef_rbMTE0xkKeHhquCJIqCbnocW0xcvk1BLPXpXsmyFQmrTxwJ23Ka5pRmozr9JCQd1NO"
                alt="Studio portrait"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-1000"
              />
            </div>
          </div>

          {/* Quote */}
          <div className="py-4 pl-8" style={{ borderLeft: '1px solid rgba(233,195,73,0.3)' }}>
            <span className="material-symbols-outlined text-4xl mb-4 block" style={{ color: '#e9c349', fontVariationSettings: "'FILL' 1" }}>format_quote</span>
            <blockquote style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 500, fontStyle: 'italic', lineHeight: 1.4, color: '#c4c7c7' }}>
              &ldquo;Photography is the only language that can be understood anywhere in the world. It is the mastery of light captured in a single, infinite breath.&rdquo;
            </blockquote>
            <cite style={{ display: 'block', marginTop: 16, fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349', fontStyle: 'normal' }}>— BRUNO BARBEY</cite>
          </div>
        </div>

        {/* Booking Form */}
        <div className="lg:col-span-7">
          <div className="glass-card p-8 md:p-12 relative">
            <div className="mb-10">
              <span style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.2em', color: '#e9c349', marginBottom: 8 }}>RESERVATION REQUEST</span>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 600, lineHeight: 1.3, color: '#e5e2e1' }}>Session Details</h2>
            </div>

            <form className="space-y-8" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FloatingInput id="name" label="Full Name" required />
                <FloatingInput id="phone" label="Phone Number" type="tel" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <FloatingInput id="email" label="Email Address" type="email" required />
                {/* Event type select */}
                <div className="relative">
                  <select
                    id="event_type"
                    name="event_type"
                    className="peer block w-full bg-transparent border-0 border-b py-3 px-0 focus:outline-none appearance-none cursor-pointer transition-all"
                    style={{ borderBottomColor: '#444748', color: '#e5e2e1', fontFamily: 'Inter, sans-serif', fontSize: 16 }}
                    onFocus={(e) => (e.target.style.borderBottomColor = '#e9c349')}
                    onBlur={(e) => (e.target.style.borderBottomColor = '#444748')}
                    defaultValue=""
                  >
                    <option value="" disabled style={{ background: '#131313' }}>Select Event Type</option>
                    <option value="commercial" style={{ background: '#131313' }}>Commercial / Brand</option>
                    <option value="editorial" style={{ background: '#131313' }}>Editorial / Fashion</option>
                    <option value="portrait" style={{ background: '#131313' }}>Private Portrait</option>
                    <option value="wedding" style={{ background: '#131313' }}>Cinematic Wedding</option>
                    <option value="other" style={{ background: '#131313' }}>Other</option>
                  </select>
                  <label
                    htmlFor="event_type"
                    className="absolute -top-3 left-0 origin-[0] scale-75 transform uppercase"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349' }}
                  >
                    Event Type
                  </label>
                  <div className="absolute right-0 top-3 pointer-events-none" style={{ color: '#e9c349' }}>
                    <span className="material-symbols-outlined">expand_more</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Date */}
                <div className="relative">
                  <input
                    id="date"
                    name="date"
                    type="date"
                    className="peer block w-full bg-transparent border-0 border-b py-3 px-0 focus:outline-none transition-all"
                    style={{ borderBottomColor: '#444748', color: '#e5e2e1', fontFamily: 'Inter, sans-serif', fontSize: 16 }}
                    onFocus={(e) => (e.target.style.borderBottomColor = '#e9c349')}
                    onBlur={(e) => (e.target.style.borderBottomColor = '#444748')}
                  />
                  <label
                    htmlFor="date"
                    className="absolute -top-3 left-0 origin-[0] scale-75 transform uppercase"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349' }}
                  >
                    Preferred Date
                  </label>
                </div>
                <FloatingInput id="location" label="Session Location" />
              </div>

              {/* Message */}
              <div className="relative">
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder=" "
                  className="peer block w-full bg-transparent border-0 border-b py-3 px-0 focus:outline-none resize-none transition-all"
                  style={{ borderBottomColor: '#444748', color: '#e5e2e1', fontFamily: 'Inter, sans-serif', fontSize: 16 }}
                  onFocus={(e) => (e.target.style.borderBottomColor = '#e9c349')}
                  onBlur={(e) => (e.target.style.borderBottomColor = '#444748')}
                />
                <label
                  htmlFor="message"
                  className="absolute top-3 left-0 origin-[0] -translate-y-6 scale-75 transform uppercase duration-300 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:left-0 peer-focus:-translate-y-6 peer-focus:scale-75"
                  style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#c4c7c7' }}
                >
                  Session Vision & Requirements
                </label>
              </div>

              {/* Submit */}
              {error && (
                <div style={{ padding: '12px 20px', background: 'rgba(255,100,100,0.1)', border: '1px solid rgba(255,100,100,0.3)', fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#ffb4ab', marginBottom: 8 }}>
                  ✗ {error}
                </div>
              )}
              <div className="pt-8 flex flex-col md:flex-row items-center gap-6">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full md:w-auto gold-glow group relative overflow-hidden flex items-center justify-center gap-4 transition-all uppercase tracking-widest"
                  style={{
                    background: submitted ? '#20201f' : '#e9c349',
                    color: submitted ? '#e9c349' : '#313030',
                    padding: '16px 48px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: '0.1em',
                    border: submitted ? '1px solid #e9c349' : 'none',
                  }}
                >
                  <span className="relative z-10">
                    {submitting ? 'Submitting...' : submitted ? '✓ Request Received' : 'Submit Request'}
                  </span>
                  {!submitting && !submitted && (
                    <span className="material-symbols-outlined relative z-10 transform group-hover:translate-x-2 transition-transform">arrow_right_alt</span>
                  )}
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </button>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 10, color: '#c4c7c7', fontStyle: 'italic', letterSpacing: '0.05em', maxWidth: 200 }}>
                  By submitting, you agree to our studio consultation process.
                </p>
              </div>
            </form>

            {/* Camera data decoration */}
            <div className="mt-12 flex justify-between items-end opacity-40">
              <div className="text-left">
                {['ISO 100', 'F/2.8', '1/250S'].map((t) => (
                  <span key={t} style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: '#e5e2e1', marginBottom: 4 }}>{t}</span>
                ))}
              </div>
              <div className="flex-1 mx-8 mb-1" style={{ height: 1, background: '#444748' }} />
              <div className="text-right">
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: '#e5e2e1' }}>STUDIO A // 2024</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
