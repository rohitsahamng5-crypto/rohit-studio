'use client';

import { useState, useEffect } from 'react';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('inbox');
  const [contacts, setContacts] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Forms
  const [uploading, setUploading] = useState(false);
  const [savingSettings, setSavingSettings] = useState(false);
  const [message, setMessage] = useState('');

  // Check auth on mount
  useEffect(() => {
    async function checkAuthStatus() {
      try {
        const res = await fetch('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) {
            setAuthenticated(true);
            fetchData();
          } else {
            setAuthenticated(false);
          }
        }
      } catch (err) {
        console.error('Auth check error:', err);
      } finally {
        setCheckingAuth(false);
      }
    }
    checkAuthStatus();
  }, []);

  // Fetch admin data
  const fetchData = async () => {
    setLoading(true);
    try {
      const [contactsRes, bookingsRes, photosRes, settingsRes] = await Promise.all([
        fetch('/api/contact'),
        fetch('/api/booking'),
        fetch('/api/photos'),
        fetch('/api/settings'),
      ]);

      if (contactsRes.ok) {
        const d = await contactsRes.json();
        setContacts(d.contacts || []);
      }
      if (bookingsRes.ok) {
        const d = await bookingsRes.json();
        setBookings(d.bookings || []);
      }
      if (photosRes.ok) {
        const d = await photosRes.json();
        setPhotos(d.photos || []);
      }
      if (settingsRes.ok) {
        const d = await settingsRes.json();
        setSettings(d.settings || {});
      }
    } catch (err) {
      console.error('Failed to fetch admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Login Handler
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: loginPassword }),
      });
      if (res.ok) {
        setAuthenticated(true);
        fetchData();
      } else {
        const data = await res.json();
        setLoginError(data.error || 'Login failed');
      }
    } catch (err) {
      setLoginError(err.message);
    }
  };

  // Logout Handler
  const handleLogout = async () => {
    try {
      const res = await fetch('/api/auth/logout', { method: 'POST' });
      if (res.ok) {
        setAuthenticated(false);
        setLoginPassword('');
      }
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };


  // Settings Save Handler
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    setMessage('');
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        setMessage('✓ Settings updated successfully');
        setTimeout(() => setMessage(''), 3000);
      } else {
        const data = await res.json();
        setMessage(`✗ Error: ${data.error || 'Failed to update'}`);
      }
    } catch (err) {
      setMessage(`✗ Error: ${err.message}`);
    } finally {
      setSavingSettings(false);
    }
  };

  // Photo Upload Handler
  const handleUploadPhoto = async (e) => {
    e.preventDefault();
    setUploading(true);
    setMessage('');
    const form = e.target;
    const fileInput = form.file;

    if (!fileInput.files[0]) {
      setMessage('✗ Please select an image file');
      setUploading(false);
      return;
    }

    const formData = new FormData();
    formData.append('file', fileInput.files[0]);
    formData.append('title', form.title.value);
    formData.append('subtitle', form.subtitle.value);
    formData.append('category', form.category.value);
    formData.append('featured', form.featured.checked);

    try {
      const res = await fetch('/api/photos', {
        method: 'POST',
        body: formData,
      });
      if (res.ok) {
        setMessage('✓ Photo uploaded successfully!');
        form.reset();
        fetchData();
        setTimeout(() => setMessage(''), 3000);
      } else {
        const data = await res.json();
        setMessage(`✗ Error: ${data.error || 'Upload failed'}`);
      }
    } catch (err) {
      setMessage(`✗ Error: ${err.message}`);
    } finally {
      setUploading(false);
    }
  };

  // Delete Photo Handler
  const handleDeletePhoto = async (id) => {
    if (!confirm('Are you sure you want to delete this photo?')) return;
    try {
      const res = await fetch(`/api/photos/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setPhotos(photos.filter((p) => p._id !== id));
      } else {
        alert('Failed to delete photo.');
      }
    } catch (err) {
      console.error(err);
    }
  };

  const tabs = [
    { id: 'inbox', label: 'Inbox & Leads', icon: 'mail' },
    { id: 'gallery', label: 'Manage Photos', icon: 'photo_library' },
    { id: 'settings', label: 'Studio Settings', icon: 'settings' },
  ];

  if (checkingAuth) {
    return (
      <div className="pt-32 pb-24 px-5 md:px-[80px] max-w-[1440px] mx-auto min-h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="material-symbols-outlined animate-spin text-5xl" style={{ color: '#e9c349' }}>sync</span>
          <p className="mt-4 text-sm" style={{ color: '#c4c7c7' }}>Verifying credentials...</p>
        </div>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="pt-40 pb-24 px-5 md:px-[80px] max-w-[1440px] mx-auto min-h-screen flex items-center justify-center">
        <div className="w-full max-w-md glass-card p-10 relative overflow-hidden group">
          <div className="viewfinder-corner top-0 left-0 border-t-2 border-l-2" />
          <div className="viewfinder-corner top-0 right-0 border-t-2 border-r-2" />
          <div className="viewfinder-corner bottom-0 left-0 border-b-2 border-l-2" />
          <div className="viewfinder-corner bottom-0 right-0 border-b-2 border-r-2" />

          <div className="text-center mb-8">
            <span className="block mb-2 uppercase tracking-widest font-semibold" style={{ fontFamily: 'Inter, sans-serif', fontSize: 11, color: '#e9c349', letterSpacing: '0.2em' }}>
              SECURED PORTAL
            </span>
            <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 28, fontWeight: 600, color: '#e5e2e1' }}>
              Studio Login
            </h2>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-widest mb-2 font-semibold text-[#c4c7c7] tracking-wider">Access Password</label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-transparent border-0 border-b py-2 focus:outline-none text-center"
                style={{ borderColor: '#444748', color: '#e5e2e1', fontSize: 16 }}
              />
            </div>

            {loginError && (
              <p className="text-xs text-red-400 text-center font-semibold">✗ {loginError}</p>
            )}

            <button
              type="submit"
              className="w-full gold-glow uppercase tracking-widest font-semibold py-3 transition-all"
              style={{
                background: '#e9c349',
                color: '#131313',
                fontSize: 11,
                letterSpacing: '0.1em',
              }}
            >
              Unlock Control Panel
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-5 md:px-[80px] max-w-[1440px] mx-auto min-h-screen">
      <header className="mb-12 flex justify-between items-end">
        <div>
          <span className="block mb-2 uppercase tracking-widest font-semibold" style={{ fontFamily: 'Inter, sans-serif', fontSize: 12, color: '#e9c349' }}>
            STUDIO MANAGEMENT
          </span>
          <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 40, fontWeight: 700, color: '#e5e2e1' }}>
            Control Panel
          </h1>
        </div>
        <button
          onClick={handleLogout}
          className="uppercase tracking-widest text-[10px] font-semibold px-4 py-2 hover:bg-white/5 transition-colors duration-300"
          style={{ border: '1px solid rgba(233,195,73,0.3)', color: '#e9c349', background: 'transparent', cursor: 'pointer' }}
        >
          Logout
        </button>
      </header>

      {/* Tabs */}
      <div className="flex border-b mb-12 gap-8" style={{ borderColor: 'rgba(68,71,72,0.3)' }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="flex items-center gap-2 pb-4 transition-all uppercase tracking-widest text-xs font-semibold"
            style={{
              color: activeTab === tab.id ? '#e9c349' : '#c4c7c7',
              borderBottom: activeTab === tab.id ? '2px solid #e9c349' : '2px solid transparent',
              background: 'none',
              borderTop: 'none',
              borderLeft: 'none',
              borderRight: 'none',
              cursor: 'pointer',
            }}
          >
            <span className="material-symbols-outlined text-sm">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {message && (
        <div
          className="mb-8 p-4 font-semibold text-sm transition-all"
          style={{
            background: message.startsWith('✓') ? 'rgba(233,195,73,0.1)' : 'rgba(255,100,100,0.1)',
            border: message.startsWith('✓') ? '1px solid #e9c349' : '1px solid #ffb4ab',
            color: message.startsWith('✓') ? '#e9c349' : '#ffb4ab',
          }}
        >
          {message}
        </div>
      )}

      {loading ? (
        <div className="text-center py-20">
          <span className="material-symbols-outlined animate-spin text-5xl" style={{ color: '#e9c349' }}>sync</span>
          <p className="mt-4 text-sm" style={{ color: '#c4c7c7' }}>Fetching studio data...</p>
        </div>
      ) : (
        <div>
          {/* TAB 1: INBOX */}
          {activeTab === 'inbox' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form Submissions */}
              <div>
                <h2 className="mb-6 flex items-center gap-2" style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, color: '#e5e2e1' }}>
                  <span className="material-symbols-outlined" style={{ color: '#e9c349' }}>contacts</span>
                  Messages ({contacts.length})
                </h2>
                <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
                  {contacts.map((c) => (
                    <div key={c._id} className="glass-card p-6 border relative">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-base" style={{ color: '#e5e2e1' }}>{c.name}</h3>
                          <a href={`mailto:${c.email}`} className="text-xs hover:text-[#e9c349] transition-colors" style={{ color: '#c4c7c7' }}>{c.email}</a>
                        </div>
                        <span className="text-[10px]" style={{ color: '#8e9192' }}>
                          {new Date(c.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: '#e9c349' }}>{c.subject || 'No Subject'}</p>
                      <p className="text-sm whitespace-pre-wrap leading-relaxed" style={{ color: '#c4c7c7' }}>{c.message}</p>
                    </div>
                  ))}
                  {contacts.length === 0 && (
                    <p className="text-sm" style={{ color: '#c4c7c7' }}>No messages received yet.</p>
                  )}
                </div>
              </div>

              {/* Booking Requests */}
              <div>
                <h2 className="mb-6 flex items-center gap-2" style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, color: '#e5e2e1' }}>
                  <span className="material-symbols-outlined" style={{ color: '#e9c349' }}>event_available</span>
                  Booking Leads ({bookings.length})
                </h2>
                <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
                  {bookings.map((b) => (
                    <div key={b._id} className="glass-card p-6 border relative">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-semibold text-base" style={{ color: '#e5e2e1' }}>{b.name}</h3>
                          <div className="flex flex-col gap-1 mt-1 text-xs" style={{ color: '#c4c7c7' }}>
                            <a href={`mailto:${b.email}`} className="hover:text-[#e9c349] transition-colors">{b.email}</a>
                            {b.phone && <span>Phone: {b.phone}</span>}
                          </div>
                        </div>
                        <span className="text-[10px]" style={{ color: '#8e9192' }}>
                          {new Date(b.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-xs mb-4 p-3" style={{ background: 'rgba(233,195,73,0.05)', borderLeft: '2px solid #e9c349' }}>
                        <div>
                          <span className="block text-[10px] uppercase tracking-widest text-[#8e9192]">Service</span>
                          <span className="font-semibold text-[#e5e2e1]">{b.eventType ? b.eventType.toUpperCase() : 'OTHER'}</span>
                        </div>
                        <div>
                          <span className="block text-[10px] uppercase tracking-widest text-[#8e9192]">Date</span>
                          <span className="font-semibold text-[#e5e2e1]">
                            {b.date ? new Date(b.date).toLocaleDateString() : 'TBD'}
                          </span>
                        </div>
                        <div className="col-span-2">
                          <span className="block text-[10px] uppercase tracking-widest text-[#8e9192]">Location</span>
                          <span className="font-semibold text-[#e5e2e1]">{b.location || 'Not Specified'}</span>
                        </div>
                      </div>
                      {b.message && (
                        <div>
                          <span className="block text-[10px] uppercase tracking-widest text-[#8e9192] mb-1">Vision / Notes</span>
                          <p className="text-sm" style={{ color: '#c4c7c7' }}>{b.message}</p>
                        </div>
                      )}
                    </div>
                  ))}
                  {bookings.length === 0 && (
                    <p className="text-sm" style={{ color: '#c4c7c7' }}>No booking requests received yet.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: MANAGE PHOTOS */}
          {activeTab === 'gallery' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Upload form */}
              <div className="lg:col-span-4">
                <h2 className="mb-6 flex items-center gap-2" style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, color: '#e5e2e1' }}>
                  <span className="material-symbols-outlined" style={{ color: '#e9c349' }}>cloud_upload</span>
                  Upload New Photo
                </h2>
                <form onSubmit={handleUploadPhoto} className="glass-card p-8 space-y-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2 font-semibold text-[#c4c7c7]">Select Image</label>
                    <input
                      name="file"
                      type="file"
                      accept="image/*"
                      required
                      className="w-full text-xs text-[#c4c7c7] file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-[#e9c349] file:text-[#131313] file:font-semibold file:text-xs file:uppercase file:tracking-wider hover:file:opacity-90"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2 font-semibold text-[#c4c7c7]">Title</label>
                    <input
                      name="title"
                      type="text"
                      required
                      placeholder="e.g. Royal Union"
                      className="w-full bg-transparent border-b py-2 focus:outline-none"
                      style={{ borderColor: '#444748', color: '#e5e2e1' }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2 font-semibold text-[#c4c7c7]">Subtitle / Location</label>
                    <input
                      name="subtitle"
                      type="text"
                      placeholder="e.g. Palace, Udaipur"
                      className="w-full bg-transparent border-b py-2 focus:outline-none"
                      style={{ borderColor: '#444748', color: '#e5e2e1' }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2 font-semibold text-[#c4c7c7]">Category</label>
                    <select
                      name="category"
                      className="w-full bg-[#131313] border-b py-2 focus:outline-none text-[#e5e2e1]"
                      style={{ borderColor: '#444748' }}
                    >
                      <option value="Wedding">Wedding</option>
                      <option value="Pre-Wedding">Pre-Wedding</option>
                      <option value="Portrait">Portrait</option>
                      <option value="Events">Events</option>
                      <option value="Corporate">Corporate</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-3">
                    <input name="featured" id="featured" type="checkbox" className="w-4 h-4 accent-[#e9c349]" />
                    <label htmlFor="featured" className="text-xs uppercase tracking-widest font-semibold text-[#c4c7c7] cursor-pointer">
                      Feature on Home Page
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="w-full gold-glow uppercase tracking-widest font-semibold py-3 transition-all"
                    style={{
                      background: '#e9c349',
                      color: '#131313',
                      fontSize: 12,
                      cursor: uploading ? 'wait' : 'pointer',
                    }}
                  >
                    {uploading ? 'Uploading to Cloudinary...' : 'Upload Image'}
                  </button>
                </form>
              </div>

              {/* Photo grid */}
              <div className="lg:col-span-8">
                <h2 className="mb-6 flex items-center gap-2" style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, color: '#e5e2e1' }}>
                  <span className="material-symbols-outlined" style={{ color: '#e9c349' }}>collections</span>
                  Gallery Archive ({photos.length})
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-[600px] overflow-y-auto pr-2">
                  {photos.map((p) => (
                    <div key={p._id} className="relative group border" style={{ borderColor: 'rgba(68,71,72,0.3)', aspectRatio: '1' }}>
                      <img src={p.thumbnailUrl || p.url} alt={p.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300" />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4">
                        <div className="text-left">
                          <span className="text-[9px] bg-[#e9c349] text-[#131313] px-2 py-0.5 font-bold uppercase tracking-wider">{p.category}</span>
                          <h4 className="text-sm font-semibold mt-2" style={{ color: '#e5e2e1' }}>{p.title}</h4>
                        </div>
                        <button
                          onClick={() => handleDeletePhoto(p._id)}
                          className="w-full bg-red-950/80 border border-red-500 hover:bg-red-900 text-red-200 text-xs py-2 uppercase tracking-widest font-semibold transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                  {photos.length === 0 && (
                    <p className="text-sm col-span-3" style={{ color: '#c4c7c7' }}>No photos uploaded yet. Fallback images are being displayed on the public gallery.</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: STUDIO SETTINGS */}
          {activeTab === 'settings' && (
            <div className="max-w-2xl">
              <h2 className="mb-6 flex items-center gap-2" style={{ fontFamily: 'Playfair Display, serif', fontSize: 24, color: '#e5e2e1' }}>
                <span className="material-symbols-outlined" style={{ color: '#e9c349' }}>tune</span>
                Details & Details
              </h2>
              <form onSubmit={handleSaveSettings} className="glass-card p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2 font-semibold text-[#c4c7c7]">Studio Name</label>
                    <input
                      type="text"
                      value={settings.studioName || ''}
                      onChange={(e) => setSettings({ ...settings, studioName: e.target.value })}
                      className="w-full bg-transparent border-b py-2 focus:outline-none"
                      style={{ borderColor: '#444748', color: '#e5e2e1' }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2 font-semibold text-[#c4c7c7]">Contact Email</label>
                    <input
                      type="email"
                      value={settings.email || ''}
                      onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                      className="w-full bg-transparent border-b py-2 focus:outline-none"
                      style={{ borderColor: '#444748', color: '#e5e2e1' }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2 font-semibold text-[#c4c7c7]">Phone Number</label>
                    <input
                      type="text"
                      value={settings.phone || ''}
                      onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                      className="w-full bg-transparent border-b py-2 focus:outline-none"
                      style={{ borderColor: '#444748', color: '#e5e2e1' }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2 font-semibold text-[#c4c7c7]">Working Hours</label>
                    <input
                      type="text"
                      value={settings.workingHours || ''}
                      onChange={(e) => setSettings({ ...settings, workingHours: e.target.value })}
                      className="w-full bg-transparent border-b py-2 focus:outline-none"
                      style={{ borderColor: '#444748', color: '#e5e2e1' }}
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs uppercase tracking-widest mb-2 font-semibold text-[#c4c7c7]">Office Address</label>
                    <textarea
                      rows={2}
                      value={settings.address || ''}
                      onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                      className="w-full bg-transparent border-b py-2 focus:outline-none resize-none"
                      style={{ borderColor: '#444748', color: '#e5e2e1' }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2 font-semibold text-[#c4c7c7]">Instagram Link</label>
                    <input
                      type="text"
                      value={settings.instagram || ''}
                      onChange={(e) => setSettings({ ...settings, instagram: e.target.value })}
                      placeholder="https://instagram.com/..."
                      className="w-full bg-transparent border-b py-2 focus:outline-none"
                      style={{ borderColor: '#444748', color: '#e5e2e1' }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest mb-2 font-semibold text-[#c4c7c7]">WhatsApp Number</label>
                    <input
                      type="text"
                      value={settings.whatsapp || ''}
                      onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                      placeholder="e.g. +919876543210"
                      className="w-full bg-transparent border-b py-2 focus:outline-none"
                      style={{ borderColor: '#444748', color: '#e5e2e1' }}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={savingSettings}
                  className="w-full md:w-auto gold-glow uppercase tracking-widest font-semibold px-8 py-3 transition-all"
                  style={{
                    background: '#e9c349',
                    color: '#131313',
                    fontSize: 12,
                    cursor: savingSettings ? 'wait' : 'pointer',
                  }}
                >
                  {savingSettings ? 'Saving Changes...' : 'Save Settings'}
                </button>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
