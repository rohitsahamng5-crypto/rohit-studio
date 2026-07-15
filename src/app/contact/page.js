'use client';

import { useState, useEffect } from 'react';

export default function ContactPage() {
  const [formState, setFormState] = useState({ status: 'idle', error: null });
  const [settings, setSettings] = useState({
    address: '42 Avenue Montaigne, 75008 Paris, France',
    phone: '+33 1 23 45 67 89',
    email: 'hello@rohitstudio.com',
    instagram: '',
    facebook: '',
    whatsapp: ''
  });

  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch('/api/settings');
        if (res.ok) {
          const data = await res.json();
          if (data.settings) {
            setSettings({
              address: data.settings.address || '42 Avenue Montaigne, 75008 Paris, France',
              phone: data.settings.phone || '+33 1 23 45 67 89',
              email: data.settings.email || 'hello@rohitstudio.com',
              instagram: data.settings.instagram || '',
              facebook: data.settings.facebook || '',
              whatsapp: data.settings.whatsapp || ''
            });
          }
        }
      } catch (err) {
        console.error('Failed to load settings:', err);
      }
    }
    loadSettings();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setFormState({ status: 'loading', error: null });

    const data = {
      name: form.name.value,
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Something went wrong');
      setFormState({ status: 'success', error: null });
      form.reset();
      setTimeout(() => setFormState({ status: 'idle', error: null }), 5000);
    } catch (err) {
      setFormState({ status: 'error', error: err.message });
    }
  };


  return (
    <div className="pt-40 pb-32">
      <div className="max-w-[1440px] mx-auto px-5 md:px-[80px]">
        {/* Hero Header */}
        <header className="mb-24 flex flex-col md:flex-row md:items-end justify-between">
          <div className="max-w-2xl">
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.3em', color: '#e9c349', display: 'block', marginBottom: 24, textTransform: 'uppercase' }}>
              Get in Touch
            </span>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(40px, 5vw, 64px)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em', color: '#e5e2e1', marginBottom: 32 }}>
              Capturing your <span style={{ fontStyle: 'italic', fontWeight: 400 }}>legacy</span> with precision.
            </h1>
          </div>
          <div className="hidden md:block pb-4">
            <div style={{ width: 128, height: 1, background: 'rgba(233,195,73,0.3)' }} />
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Contact Form */}
          <div className="lg:col-span-7 space-y-16">
            <div className="glass-card p-12 relative overflow-hidden group">
              {/* Viewfinder corners on hover */}
              <div className="viewfinder-corner top-0 left-0 border-t-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="viewfinder-corner top-0 right-0 border-t-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="viewfinder-corner bottom-0 left-0 border-b-2 border-l-2 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="viewfinder-corner bottom-0 right-0 border-b-2 border-r-2 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <form className="space-y-12" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  {[
                    { id: 'name', label: 'Full Name', type: 'text' },
                    { id: 'email', label: 'Email Address', type: 'email' },
                  ].map(({ id, label, type }) => (
                    <div key={id} className="relative group/field">
                      <input
                        id={id}
                        type={type}
                        placeholder=" "
                        className="peer w-full bg-transparent py-4 transition-colors focus:outline-none"
                        style={{ borderBottom: '1px solid #444748', fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#e5e2e1' }}
                        onFocus={(e) => (e.target.style.borderBottomColor = '#e9c349')}
                        onBlur={(e) => (e.target.style.borderBottomColor = '#444748')}
                      />
                      <label
                        htmlFor={id}
                        className="absolute left-0 top-4 pointer-events-none transition-all peer-focus:-top-4 peer-[:not(:placeholder-shown)]:-top-4"
                        style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#c4c7c7' }}
                      >
                        {label}
                      </label>
                    </div>
                  ))}
                </div>

                {[
                  { id: 'subject', label: 'Subject', type: 'text' },
                ].map(({ id, label, type }) => (
                  <div key={id} className="relative">
                    <input
                      id={id}
                      type={type}
                      placeholder=" "
                      className="peer w-full bg-transparent py-4 transition-colors focus:outline-none"
                      style={{ borderBottom: '1px solid #444748', fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#e5e2e1' }}
                      onFocus={(e) => (e.target.style.borderBottomColor = '#e9c349')}
                      onBlur={(e) => (e.target.style.borderBottomColor = '#444748')}
                    />
                    <label
                      htmlFor={id}
                      className="absolute left-0 top-4 pointer-events-none transition-all peer-focus:-top-4 peer-[:not(:placeholder-shown)]:-top-4"
                      style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#c4c7c7' }}
                    >
                      {label}
                    </label>
                  </div>
                ))}

                <div className="relative">
                  <textarea
                    id="message"
                    rows={4}
                    placeholder=" "
                    className="peer w-full bg-transparent py-4 transition-colors focus:outline-none resize-none"
                    style={{ borderBottom: '1px solid #444748', fontFamily: 'Inter, sans-serif', fontSize: 16, color: '#e5e2e1' }}
                    onFocus={(e) => (e.target.style.borderBottomColor = '#e9c349')}
                    onBlur={(e) => (e.target.style.borderBottomColor = '#444748')}
                  />
                  <label
                    htmlFor="message"
                    className="absolute left-0 top-4 pointer-events-none transition-all peer-focus:-top-4 peer-[:not(:placeholder-shown)]:-top-4"
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#c4c7c7' }}
                  >
                    Your Vision
                  </label>
                </div>

                {/* Status messages */}
                {formState.status === 'success' && (
                  <div style={{ padding: '16px 24px', background: 'rgba(233,195,73,0.1)', border: '1px solid rgba(233,195,73,0.3)', fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#e9c349' }}>
                    ✓ Message sent! We&apos;ll get back to you within 24 hours.
                  </div>
                )}
                {formState.status === 'error' && (
                  <div style={{ padding: '16px 24px', background: 'rgba(255,100,100,0.1)', border: '1px solid rgba(255,100,100,0.3)', fontFamily: 'Inter, sans-serif', fontSize: 14, color: '#ffb4ab' }}>
                    ✗ {formState.error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formState.status === 'loading'}
                  className="group flex items-center space-x-4 transition-colors duration-300"
                  style={{ color: '#e9c349', background: 'none', border: 'none', cursor: formState.status === 'loading' ? 'wait' : 'pointer', opacity: formState.status === 'loading' ? 0.7 : 1 }}
                >
                  <span style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                    {formState.status === 'loading' ? 'Sending...' : 'Send Message'}
                  </span>
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
                    style={{ border: '1px solid rgba(233,195,73,0.3)' }}
                  >

                    <span className="material-symbols-outlined" style={{ fontSize: 20 }}>arrow_forward</span>
                  </div>
                </button>
              </form>
            </div>

            {/* Map */}
            <div className="relative w-full overflow-hidden border grayscale hover:grayscale-0 transition-all duration-1000" style={{ aspectRatio: '21/9', borderColor: 'rgba(68,71,72,0.3)' }}>
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAZI5yMw3yclKSAJuHcPePyno2fy1JN5ly9-1j14ut3aVmrmvOhinb31CIIbd-6TjtdeIOnzRalS3jOMtYFEslT0RVioltcdrfJz4sTyZVTDhH4Q61Z98wls0PfzFGRAnVIhfhKFcez0Gqa_HZilUr6ERMFWfvr5Sc4cnArzOvu7sFIdQplmsnw5XeR53Ub9pu-1_ngfGq9LB-W-9t3w4hvhDDafuzItdEUF4etmjteikz-PIFrVS1IdFD4d-DeZvU_O0_pfHyPv315')" }}
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center animate-pulse"
                  style={{ background: 'rgba(233,195,73,0.2)', border: '1px solid #e9c349' }}
                >
                  <div className="w-4 h-4 rounded-full" style={{ background: '#e9c349' }} />
                </div>
            </div>
          </div>
        </div>
        {/* Info Sidebar */}
        <div className="lg:col-span-5 space-y-16 lg:pl-16">
            <div className="space-y-12">
              <div className="group">
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349', marginBottom: 16, textTransform: 'uppercase' }}>Office</p>
                <address
                  style={{ fontStyle: 'normal', fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 500, lineHeight: 1.4, color: '#e5e2e1', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#e9c349')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = '#e5e2e1')}
                  className="whitespace-pre-wrap"
                >
                  {settings.address}
                </address>
              </div>
              <div className="group">
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349', marginBottom: 16, textTransform: 'uppercase' }}>Direct</p>
                <a
                  href={`mailto:${settings.email}`}
                  style={{ display: 'block', fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 500, lineHeight: 1.4, color: '#e5e2e1', marginBottom: 8, transition: 'color 0.3s' }}
                  onMouseEnter={(e) => (e.target.style.color = '#e9c349')}
                  onMouseLeave={(e) => (e.target.style.color = '#e5e2e1')}
                >
                  {settings.email}
                </a>
                <a
                  href={`tel:${settings.phone}`}
                  style={{ display: 'block', fontFamily: 'Playfair Display, serif', fontSize: 24, fontWeight: 500, lineHeight: 1.4, color: '#e5e2e1', transition: 'color 0.3s' }}
                  onMouseEnter={(e) => (e.target.style.color = '#e9c349')}
                  onMouseLeave={(e) => (e.target.style.color = '#e5e2e1')}
                >
                  {settings.phone}
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-8">
              <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', color: '#e9c349', textTransform: 'uppercase' }}>Social Channels</p>
              <div className="flex flex-col space-y-6">
                {[
                  // { name: 'Instagram', url: settings.instagram || '#' },
                  { name: 'Facebook', url: settings.facebook || 'https://www.facebook.com/profile.php?id=100092427755843' },
                  { name: 'WhatsApp', url: settings.whatsapp ? `https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}` : '#' }
                ].map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between group/soc py-4 transition-all"
                    style={{ borderBottom: '1px solid rgba(68,71,72,0.2)' }}
                  >
                    <span
                      className="group-hover/soc:pl-4 transition-all duration-300"
                      style={{ fontFamily: 'Inter, sans-serif', fontSize: 18, lineHeight: 1.6, color: '#e5e2e1' }}
                    >
                      {s.name}
                    </span>
                    <span className="material-symbols-outlined opacity-0 group-hover/soc:opacity-100 transition-all" style={{ color: '#e9c349' }}>north_east</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Image */}
            <div className="relative w-full overflow-hidden" style={{ aspectRatio: '1' }}>
              <div className="absolute inset-0 z-10" style={{ background: 'linear-gradient(to top, #131313, transparent)' }} />
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDafPs4P81ltTGZdEtv_TizbDI8ImRWbllp5SQIA2CArplBM6yb09qY-0ajL-K8kzYd03ueAlN-56kXMOAbcnd-Ff4_jdPlafdZFWklATiVz40eM2TD-5vwcFHl7niWFrLoqwQIASomcI1a6V_qdhxLd7lIXiGuqYMrI_6tJARCQnAqL_ADXUtALSDkYfel-tx92S6P9hi9rdrWm8mKDLWCMccYUE9GhNwUpZgOdU0CpHzdYNS1okcD10Tc65UioM4TTGrwdQXF4-N4"
                alt="Vintage Leica camera"
                className="w-full h-full object-cover grayscale hover:scale-110 transition-transform duration-[2000ms]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
