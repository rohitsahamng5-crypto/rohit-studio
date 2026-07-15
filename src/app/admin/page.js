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

  // Inbox & CRM states
  const [inboxSubTab, setInboxSubTab] = useState('leads'); // 'leads' or 'messages'
  const [selectedLeadId, setSelectedLeadId] = useState(null);
  const [selectedMessageId, setSelectedMessageId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [leadsFilter, setLeadsFilter] = useState('all');
  const [messagesFilter, setMessagesFilter] = useState('all');
  const [actionLoading, setActionLoading] = useState(false);

  // Status/CRUD Handlers
  const handleUpdateBookingStatus = async (id, newStatus) => {
    setActionLoading(true);
    try {
      const res = await fetch(`/api/booking/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        const data = await res.json();
        setBookings((prev) => prev.map((b) => b._id === id ? data.booking : b));
        setMessage('✓ Booking status updated');
        setTimeout(() => setMessage(''), 3000);
      } else {
        const data = await res.json();
        setMessage(`✗ Error: ${data.error || 'Failed to update status'}`);
      }
    } catch (err) {
      setMessage(`✗ Error: ${err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteBooking = async (id) => {
    if (!confirm('Are you sure you want to permanently delete this booking lead? This cannot be undone.')) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/booking/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setBookings((prev) => prev.filter((b) => b._id !== id));
        if (selectedLeadId === id) {
          setSelectedLeadId(null);
        }
        setMessage('✓ Booking lead deleted successfully');
        setTimeout(() => setMessage(''), 3000);
      } else {
        const data = await res.json();
        setMessage(`✗ Error: ${data.error || 'Failed to delete booking'}`);
      }
    } catch (err) {
      setMessage(`✗ Error: ${err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  const handleUpdateContactStatus = async (id, newStatus) => {
    setActionLoading(true);
    try {
      const res = await fetch(`/api/contact/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        const data = await res.json();
        setContacts((prev) => prev.map((c) => c._id === id ? data.contact : c));
        setMessage('✓ Message status updated');
        setTimeout(() => setMessage(''), 3000);
      } else {
        const data = await res.json();
        setMessage(`✗ Error: ${data.error || 'Failed to update status'}`);
      }
    } catch (err) {
      setMessage(`✗ Error: ${err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteContact = async (id) => {
    if (!confirm('Are you sure you want to permanently delete this message? This cannot be undone.')) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/contact/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setContacts((prev) => prev.filter((c) => c._id !== id));
        if (selectedMessageId === id) {
          setSelectedMessageId(null);
        }
        setMessage('✓ Message deleted successfully');
        setTimeout(() => setMessage(''), 3000);
      } else {
        const data = await res.json();
        setMessage(`✗ Error: ${data.error || 'Failed to delete message'}`);
      }
    } catch (err) {
      setMessage(`✗ Error: ${err.message}`);
    } finally {
      setActionLoading(false);
    }
  };

  const getEventLabel = (type) => {
    const EVENT_LABELS = {
      commercial: 'Commercial / Brand',
      editorial: 'Editorial / Fashion',
      portrait: 'Private Portrait',
      wedding: 'Cinematic Wedding',
      other: 'Other',
    };
    return EVENT_LABELS[type] || type || 'Other';
  };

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
            <div className="space-y-8 animate-fadeIn">
              {/* Inbox Sub-Tabs & Counts */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-[#444748]/30">
                <div className="flex gap-4">
                  <button
                    onClick={() => {
                      setInboxSubTab('leads');
                      setSearchQuery('');
                    }}
                    className="px-6 py-2.5 rounded-full transition-all uppercase tracking-widest text-[10px] font-semibold flex items-center gap-2 border cursor-pointer"
                    style={{
                      background: inboxSubTab === 'leads' ? '#e9c349' : 'transparent',
                      color: inboxSubTab === 'leads' ? '#131313' : '#c4c7c7',
                      borderColor: inboxSubTab === 'leads' ? '#e9c349' : 'rgba(68,71,72,0.3)',
                    }}
                  >
                    <span className="material-symbols-outlined text-sm">event_available</span>
                    Booking Leads
                    <span
                      className="px-2 py-0.5 rounded-full text-[9px] font-bold"
                      style={{
                        background: inboxSubTab === 'leads' ? '#131313' : 'rgba(233,195,73,0.15)',
                        color: inboxSubTab === 'leads' ? '#e9c349' : '#e9c349',
                      }}
                    >
                      {bookings.length}
                    </span>
                  </button>
                  <button
                    onClick={() => {
                      setInboxSubTab('messages');
                      setSearchQuery('');
                    }}
                    className="px-6 py-2.5 rounded-full transition-all uppercase tracking-widest text-[10px] font-semibold flex items-center gap-2 border cursor-pointer"
                    style={{
                      background: inboxSubTab === 'messages' ? '#e9c349' : 'transparent',
                      color: inboxSubTab === 'messages' ? '#131313' : '#c4c7c7',
                      borderColor: inboxSubTab === 'messages' ? '#e9c349' : 'rgba(68,71,72,0.3)',
                    }}
                  >
                    <span className="material-symbols-outlined text-sm">contacts</span>
                    Messages
                    <span
                      className="px-2 py-0.5 rounded-full text-[9px] font-bold"
                      style={{
                        background: inboxSubTab === 'messages' ? '#131313' : 'rgba(233,195,73,0.15)',
                        color: inboxSubTab === 'messages' ? '#e9c349' : '#e9c349',
                      }}
                    >
                      {contacts.length}
                    </span>
                  </button>
                </div>

                {/* Quick stats counter */}
                <div className="text-[10px] text-[#8e9192] uppercase tracking-widest">
                  {inboxSubTab === 'leads' ? (
                    <span>Pending: {bookings.filter(b => b.status === 'pending').length} · Confirmed: {bookings.filter(b => b.status === 'confirmed').length}</span>
                  ) : (
                    <span>New: {contacts.filter(c => c.status === 'new').length} · Total: {contacts.length}</span>
                  )}
                </div>
              </div>

              {/* Search & Filter Row */}
              <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between p-4 border border-[#444748]/30" style={{ background: 'rgba(26,26,26,0.4)' }}>
                {/* Search */}
                <div className="flex-1 relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#8e9192]">search</span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={inboxSubTab === 'leads' ? "Search leads by name, email, event, or location..." : "Search messages by name, email, subject, or content..."}
                    className="w-full bg-transparent border-b py-2 pl-9 focus:outline-none focus:border-[#e9c349] transition-colors text-xs text-[#e5e2e1]"
                    style={{ borderColor: 'rgba(68,71,72,0.5)' }}
                  />
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap gap-2 items-center">
                  <span className="text-[10px] uppercase tracking-widest text-[#8e9192] mr-2">Filter:</span>
                  {inboxSubTab === 'leads' ? (
                    <>
                      {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((f) => (
                        <button
                          key={f}
                          onClick={() => setLeadsFilter(f)}
                          className="px-3 py-1 text-[10px] uppercase tracking-widest transition-all cursor-pointer font-semibold"
                          style={{
                            borderBottom: leadsFilter === f ? '2px solid #e9c349' : '2px solid transparent',
                            color: leadsFilter === f ? '#e9c349' : '#8e9192',
                          }}
                        >
                          {f} ({f === 'all' ? bookings.length : bookings.filter(b => b.status === f).length})
                        </button>
                      ))}
                    </>
                  ) : (
                    <>
                      {['all', 'new', 'read', 'replied', 'archived'].map((f) => (
                        <button
                          key={f}
                          onClick={() => setMessagesFilter(f)}
                          className="px-3 py-1 text-[10px] uppercase tracking-widest transition-all cursor-pointer font-semibold"
                          style={{
                            borderBottom: messagesFilter === f ? '2px solid #e9c349' : '2px solid transparent',
                            color: messagesFilter === f ? '#e9c349' : '#8e9192',
                          }}
                        >
                          {f} ({f === 'all' ? contacts.length : contacts.filter(c => c.status === f).length})
                        </button>
                      ))}
                    </>
                  )}
                </div>
              </div>

              {/* Master-Detail Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* LIST PANEL (Left) */}
                <div className="lg:col-span-5 flex flex-col gap-3 max-h-[600px] overflow-y-auto pr-2">
                  {inboxSubTab === 'leads' ? (
                    // Booking Leads List
                    (() => {
                      const filteredBookings = bookings.filter((b) => {
                        const matchesSearch =
                          b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          b.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (b.phone && b.phone.includes(searchQuery)) ||
                          (b.eventType && b.eventType.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          (b.location && b.location.toLowerCase().includes(searchQuery.toLowerCase()));
                        
                        const matchesFilter = leadsFilter === 'all' || b.status === leadsFilter;
                        return matchesSearch && matchesFilter;
                      });

                      if (filteredBookings.length === 0) {
                        return (
                          <div className="text-center py-12 glass-card border border-[#444748]/30">
                            <span className="material-symbols-outlined text-4xl mb-2 text-[#8e9192]">event_busy</span>
                            <p className="text-xs text-[#c4c7c7]">No booking requests found.</p>
                          </div>
                        );
                      }

                      return filteredBookings.map((b) => {
                        const isSelected = selectedLeadId === b._id;
                        const statusColors = {
                          pending: { text: '#e9c349', bg: 'rgba(233,195,73,0.05)', border: 'rgba(233,195,73,0.2)' },
                          confirmed: { text: '#4ade80', bg: 'rgba(74,222,128,0.05)', border: 'rgba(74,222,128,0.2)' },
                          completed: { text: '#60a5fa', bg: 'rgba(96,165,250,0.05)', border: 'rgba(96,165,250,0.2)' },
                          cancelled: { text: '#f87171', bg: 'rgba(248,113,113,0.05)', border: 'rgba(248,113,113,0.2)' },
                        };
                        const colors = statusColors[b.status] || statusColors.pending;

                        return (
                          <div
                            key={b._id}
                            onClick={() => setSelectedLeadId(b._id)}
                            className="glass-card p-5 border transition-all duration-300 relative cursor-pointer group flex flex-col justify-between"
                            style={{
                              borderColor: isSelected ? '#e9c349' : 'rgba(233, 195, 73, 0.1)',
                              background: isSelected ? 'rgba(233, 195, 73, 0.05)' : 'rgba(26, 26, 26, 0.6)',
                            }}
                          >
                            {/* Viewfinder-like indicators on select */}
                            {isSelected && (
                              <>
                                <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#e9c349]" />
                                <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#e9c349]" />
                                <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#e9c349]" />
                                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#e9c349]" />
                              </>
                            )}
                            
                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h3 className="font-semibold text-sm text-[#e5e2e1] group-hover:text-[#e9c349] transition-colors">
                                  {b.name}
                                </h3>
                                <span className="text-[10px] text-[#8e9192]">
                                  {getEventLabel(b.eventType)}
                                </span>
                              </div>
                              <span className="text-[10px] text-[#8e9192]">
                                {new Date(b.createdAt).toLocaleDateString()}
                              </span>
                            </div>

                            <p className="text-xs text-[#c4c7c7] line-clamp-1 mb-3">
                              {b.message || 'No additional details provided.'}
                            </p>

                            <div className="flex justify-between items-center mt-2">
                              <span className="text-[9px] text-[#8e9192]">
                                {b.date ? new Date(b.date).toLocaleDateString() : 'Date TBD'}
                              </span>
                              <span
                                className="text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 border"
                                style={{
                                  color: colors.text,
                                  borderColor: colors.border,
                                  background: colors.bg,
                                }}
                              >
                                {b.status}
                              </span>
                            </div>
                          </div>
                        );
                      });
                    })()
                  ) : (
                    // Contact Messages List
                    (() => {
                      const filteredContacts = contacts.filter((c) => {
                        const matchesSearch =
                          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (c.subject && c.subject.toLowerCase().includes(searchQuery.toLowerCase())) ||
                          c.message.toLowerCase().includes(searchQuery.toLowerCase());
                        
                        const matchesFilter = messagesFilter === 'all' || c.status === messagesFilter;
                        return matchesSearch && matchesFilter;
                      });

                      if (filteredContacts.length === 0) {
                        return (
                          <div className="text-center py-12 glass-card border border-[#444748]/30">
                            <span className="material-symbols-outlined text-4xl mb-2 text-[#8e9192]">mail</span>
                            <p className="text-xs text-[#c4c7c7]">No messages found.</p>
                          </div>
                        );
                      }

                      return filteredContacts.map((c) => {
                        const isSelected = selectedMessageId === c._id;
                        const statusColors = {
                          new: { text: '#e9c349', bg: 'rgba(233,195,73,0.05)', border: 'rgba(233,195,73,0.2)' },
                          read: { text: '#9ca3af', bg: 'rgba(156,163,175,0.05)', border: 'rgba(156,163,175,0.2)' },
                          replied: { text: '#34d399', bg: 'rgba(52,211,153,0.05)', border: 'rgba(52,211,153,0.2)' },
                          archived: { text: '#818cf8', bg: 'rgba(129,140,248,0.05)', border: 'rgba(129,140,248,0.2)' },
                        };
                        const colors = statusColors[c.status] || statusColors.new;

                        return (
                          <div
                            key={c._id}
                            onClick={() => setSelectedMessageId(c._id)}
                            className="glass-card p-5 border transition-all duration-300 relative cursor-pointer group flex flex-col justify-between"
                            style={{
                              borderColor: isSelected ? '#e9c349' : 'rgba(233, 195, 73, 0.1)',
                              background: isSelected ? 'rgba(233, 195, 73, 0.05)' : 'rgba(26, 26, 26, 0.6)',
                            }}
                          >
                            {isSelected && (
                              <>
                                <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t-2 border-l-2 border-[#e9c349]" />
                                <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t-2 border-r-2 border-[#e9c349]" />
                                <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-2 border-l-2 border-[#e9c349]" />
                                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-2 border-r-2 border-[#e9c349]" />
                              </>
                            )}

                            <div className="flex justify-between items-start mb-2">
                              <div>
                                <h3 className="font-semibold text-sm text-[#e5e2e1] group-hover:text-[#e9c349] transition-colors flex items-center gap-1.5">
                                  {c.status === 'new' && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#e9c349]" title="New unread message" />
                                  )}
                                  {c.name}
                                </h3>
                                <span className="text-[10px] text-[#8e9192]">
                                  {c.subject || 'No Subject'}
                                </span>
                              </div>
                              <span className="text-[10px] text-[#8e9192]">
                                {new Date(c.createdAt).toLocaleDateString()}
                              </span>
                            </div>

                            <p className="text-xs text-[#c4c7c7] line-clamp-1 mb-3">
                              {c.message}
                            </p>

                            <div className="flex justify-end mt-2">
                              <span
                                className="text-[9px] uppercase tracking-widest font-bold px-2 py-0.5 border"
                                style={{
                                  color: colors.text,
                                  borderColor: colors.border,
                                  background: colors.bg,
                                }}
                              >
                                {c.status}
                              </span>
                            </div>
                          </div>
                        );
                      });
                    })()
                  )}
                </div>

                {/* DETAIL PANEL (Right) */}
                <div className="lg:col-span-7">
                  {inboxSubTab === 'leads' ? (
                    // Booking Detail View
                    (() => {
                      const selectedLead = bookings.find((b) => b._id === selectedLeadId);

                      if (!selectedLead) {
                        return (
                          <div className="flex flex-col items-center justify-center text-center py-24 glass-card border border-[#444748]/30 min-h-[400px]">
                            <div className="relative w-16 h-16 border border-dashed border-[#e9c349]/40 mb-6 flex items-center justify-center">
                              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#e9c349]" />
                              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#e9c349]" />
                              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#e9c349]" />
                              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#e9c349]" />
                              <span className="material-symbols-outlined text-3xl text-[#8e9192]">event_available</span>
                            </div>
                            <h3 className="font-semibold text-base text-[#e5e2e1] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                              Select a Booking Lead
                            </h3>
                            <p className="text-xs text-[#8e9192] max-w-[280px]">
                              Select a client session request from the left list to review detailed requirements, update confirmation status, or delete the entry.
                            </p>
                          </div>
                        );
                      }

                      const statusColors = {
                        pending: { text: '#e9c349', bg: 'rgba(233,195,73,0.05)', border: 'rgba(233,195,73,0.2)' },
                        confirmed: { text: '#4ade80', bg: 'rgba(74,222,128,0.05)', border: 'rgba(74,222,128,0.2)' },
                        completed: { text: '#60a5fa', bg: 'rgba(96,165,250,0.05)', border: 'rgba(96,165,250,0.2)' },
                        cancelled: { text: '#f87171', bg: 'rgba(248,113,113,0.05)', border: 'rgba(248,113,113,0.2)' },
                      };
                      const colors = statusColors[selectedLead.status] || statusColors.pending;

                      const mailtoUrl = `mailto:${selectedLead.email}?subject=Booking Request Reply - Rohit Studio&body=Hi ${selectedLead.name},%0D%0A%0D%0AThank you for reaching out to Rohit Studio regarding your ${getEventLabel(selectedLead.eventType).toLowerCase()} request.%0D%0A%0D%0AWe have reviewed your request for ${selectedLead.date ? new Date(selectedLead.date).toLocaleDateString() : 'TBD'} and would love to connect with you. Please let us know if you have any questions or are available for a brief call.%0D%0A%0D%0ABest regards,%0D%0ARohit Studio Team`;

                      return (
                        <div className="glass-card p-8 border relative" style={{ borderColor: 'rgba(233, 195, 73, 0.15)' }}>
                          <div className="flex justify-between items-start mb-6">
                            <div>
                              <span className="text-[10px] uppercase tracking-widest font-semibold text-[#e9c349] block mb-1">
                                SESSION REQUEST
                              </span>
                              <h2 className="text-3xl font-bold text-[#e5e2e1] leading-tight mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                                {selectedLead.name}
                              </h2>
                              <p className="text-[10px] text-[#8e9192]">
                                Received on {new Date(selectedLead.createdAt).toLocaleString()}
                              </p>
                            </div>
                            <span
                              className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 border"
                              style={{
                                color: colors.text,
                                borderColor: colors.border,
                                background: colors.bg,
                              }}
                            >
                              {selectedLead.status}
                            </span>
                          </div>

                          {/* Client Metadata Grid */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 border border-[#444748]/20 bg-black/10 rounded mb-6">
                            <div>
                              <span className="block text-[9px] uppercase tracking-widest text-[#8e9192] mb-1">Email Address</span>
                              <a href={`mailto:${selectedLead.email}`} className="text-xs font-medium text-[#e5e2e1] hover:text-[#e9c349] transition-colors flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-[14px]">mail</span>
                                {selectedLead.email}
                              </a>
                            </div>
                            {selectedLead.phone && (
                              <div>
                                <span className="block text-[9px] uppercase tracking-widest text-[#8e9192] mb-1">Phone Number</span>
                                <a href={`tel:${selectedLead.phone}`} className="text-xs font-medium text-[#e5e2e1] hover:text-[#e9c349] transition-colors flex items-center gap-1.5">
                                  <span className="material-symbols-outlined text-[14px]">phone</span>
                                  {selectedLead.phone}
                                </a>
                              </div>
                            )}
                            <div>
                              <span className="block text-[9px] uppercase tracking-widest text-[#8e9192] mb-1">Event Type</span>
                              <span className="text-xs font-semibold text-[#e9c349] flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-[14px]">photo_camera</span>
                                {getEventLabel(selectedLead.eventType)}
                              </span>
                            </div>
                            <div>
                              <span className="block text-[9px] uppercase tracking-widest text-[#8e9192] mb-1">Preferred Date</span>
                              <span className="text-xs font-semibold text-[#e5e2e1] flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-[14px]">calendar_today</span>
                                {selectedLead.date ? new Date(selectedLead.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'TBD'}
                              </span>
                            </div>
                            <div className="col-span-2">
                              <span className="block text-[9px] uppercase tracking-widest text-[#8e9192] mb-1">Location</span>
                              <span className="text-xs font-medium text-[#e5e2e1] flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-[14px]">location_on</span>
                                {selectedLead.location || 'Not Specified'}
                              </span>
                            </div>
                          </div>

                          {/* Message Body */}
                          <div className="mb-8">
                            <span className="block text-[9px] uppercase tracking-widest text-[#8e9192] mb-2">VISION / CUSTOM NOTES</span>
                            <div className="p-5 bg-white/5 border border-[#444748]/30 rounded text-xs text-[#c4c7c7] whitespace-pre-wrap leading-relaxed italic">
                              "{selectedLead.message || 'No specific details provided.'}"
                            </div>
                          </div>

                          {/* Control Actions */}
                          <div className="border-t border-[#444748]/30 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            {/* Status controls */}
                            <div>
                              <span className="block text-[9px] uppercase tracking-widest text-[#8e9192] mb-2 font-semibold">Change Status</span>
                              <div className="flex flex-wrap gap-2">
                                {['pending', 'confirmed', 'completed', 'cancelled'].map((st) => (
                                  <button
                                    key={st}
                                    disabled={actionLoading || selectedLead.status === st}
                                    onClick={() => handleUpdateBookingStatus(selectedLead._id, st)}
                                    className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest transition-colors disabled:opacity-50 border cursor-pointer"
                                    style={{
                                      borderColor: selectedLead.status === st ? '#e9c349' : 'rgba(142,145,146,0.3)',
                                      background: selectedLead.status === st ? 'rgba(233,195,73,0.1)' : 'transparent',
                                      color: selectedLead.status === st ? '#e9c349' : '#8e9192',
                                    }}
                                  >
                                    {st}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Utility Actions */}
                            <div className="flex gap-3 mt-4 md:mt-0">
                              <a
                                href={mailtoUrl}
                                className="px-4 py-2 border border-[#e9c349]/30 hover:border-[#e9c349] text-[#e9c349] font-semibold text-[10px] uppercase tracking-widest flex items-center gap-1.5 transition-all duration-300 gold-glow"
                              >
                                <span className="material-symbols-outlined text-xs">reply</span>
                                Reply
                              </a>
                              <button
                                disabled={actionLoading}
                                onClick={() => handleDeleteBooking(selectedLead._id)}
                                className="px-4 py-2 border border-red-500/30 hover:border-red-500 hover:bg-red-950/20 text-red-400 font-semibold text-[10px] uppercase tracking-widest flex items-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <span className="material-symbols-outlined text-xs">delete</span>
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })()
                  ) : (
                    // Contact Message Detail View
                    (() => {
                      const selectedMessage = contacts.find((c) => c._id === selectedMessageId);

                      if (!selectedMessage) {
                        return (
                          <div className="flex flex-col items-center justify-center text-center py-24 glass-card border border-[#444748]/30 min-h-[400px]">
                            <div className="relative w-16 h-16 border border-dashed border-[#e9c349]/40 mb-6 flex items-center justify-center">
                              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#e9c349]" />
                              <div className="absolute top-0 right-0 w-2.5 h-2.5 border-t border-r border-[#e9c349]" />
                              <div className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b border-l border-[#e9c349]" />
                              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#e9c349]" />
                              <span className="material-symbols-outlined text-3xl text-[#8e9192]">mail</span>
                            </div>
                            <h3 className="font-semibold text-base text-[#e5e2e1] mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                              Select a Message
                            </h3>
                            <p className="text-xs text-[#8e9192] max-w-[280px]">
                              Select an inquiry message from the left list to read the full body, mark it as read/archived, or permanently delete it.
                            </p>
                          </div>
                        );
                      }

                      // Auto mark as read if it is 'new' when selected!
                      if (selectedMessage.status === 'new') {
                        setTimeout(() => handleUpdateContactStatus(selectedMessage._id, 'read'), 1000);
                      }

                      const statusColors = {
                        new: { text: '#e9c349', bg: 'rgba(233,195,73,0.05)', border: 'rgba(233,195,73,0.2)' },
                        read: { text: '#9ca3af', bg: 'rgba(156,163,175,0.05)', border: 'rgba(156,163,175,0.2)' },
                        replied: { text: '#34d399', bg: 'rgba(52,211,153,0.05)', border: 'rgba(52,211,153,0.2)' },
                        archived: { text: '#818cf8', bg: 'rgba(129,140,248,0.05)', border: 'rgba(129,140,248,0.2)' },
                      };
                      const colors = statusColors[selectedMessage.status] || statusColors.new;

                      const mailtoUrl = `mailto:${selectedMessage.email}?subject=Re: ${selectedMessage.subject || 'Inquiry at Rohit Studio'}&body=Hi ${selectedMessage.name},%0D%0A%0D%0AThank you for contacting Rohit Studio.%0D%0A%0D%0ARegarding your message:%0D%0A"${selectedMessage.message.substring(0, 100)}..."%0D%0A%0D%0A[Type reply here]%0D%0A%0D%0ABest regards,%0D%0ARohit Studio Team`;

                      return (
                        <div className="glass-card p-8 border relative" style={{ borderColor: 'rgba(233, 195, 73, 0.15)' }}>
                          <div className="flex justify-between items-start mb-6">
                            <div>
                              <span className="text-[10px] uppercase tracking-widest font-semibold text-[#e9c349] block mb-1">
                                GENERAL INQUIRY
                              </span>
                              <h2 className="text-3xl font-bold text-[#e5e2e1] leading-tight mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                                {selectedMessage.name}
                              </h2>
                              <p className="text-[10px] text-[#8e9192]">
                                Received on {new Date(selectedMessage.createdAt).toLocaleString()}
                              </p>
                            </div>
                            <span
                              className="text-[10px] uppercase tracking-widest font-bold px-3 py-1 border"
                              style={{
                                color: colors.text,
                                borderColor: colors.border,
                                background: colors.bg,
                              }}
                            >
                              {selectedMessage.status}
                            </span>
                          </div>

                          {/* Client Metadata Card */}
                          <div className="p-4 border border-[#444748]/20 bg-black/10 rounded mb-6 flex flex-wrap gap-6 justify-between items-center">
                            <div>
                              <span className="block text-[9px] uppercase tracking-widest text-[#8e9192] mb-1">Email Address</span>
                              <a href={`mailto:${selectedMessage.email}`} className="text-xs font-medium text-[#e5e2e1] hover:text-[#e9c349] transition-colors flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-[14px]">mail</span>
                                {selectedMessage.email}
                              </a>
                            </div>
                            <div>
                              <span className="block text-[9px] uppercase tracking-widest text-[#8e9192] mb-1">Subject</span>
                              <span className="text-xs font-semibold text-[#e9c349] block">
                                {selectedMessage.subject || 'No Subject'}
                              </span>
                            </div>
                          </div>

                          {/* Message Body */}
                          <div className="mb-8">
                            <span className="block text-[9px] uppercase tracking-widest text-[#8e9192] mb-2">Message Body</span>
                            <div className="p-6 bg-white/5 border border-[#444748]/30 rounded text-xs text-[#c4c7c7] whitespace-pre-wrap leading-relaxed">
                              {selectedMessage.message}
                            </div>
                          </div>

                          {/* Control Actions */}
                          <div className="border-t border-[#444748]/30 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            {/* Status controls */}
                            <div>
                              <span className="block text-[9px] uppercase tracking-widest text-[#8e9192] mb-2 font-semibold">Change Status</span>
                              <div className="flex flex-wrap gap-2">
                                {['new', 'read', 'replied', 'archived'].map((st) => (
                                  <button
                                    key={st}
                                    disabled={actionLoading || selectedMessage.status === st}
                                    onClick={() => handleUpdateContactStatus(selectedMessage._id, st)}
                                    className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest transition-colors disabled:opacity-50 border cursor-pointer"
                                    style={{
                                      borderColor: selectedMessage.status === st ? '#e9c349' : 'rgba(142,145,146,0.3)',
                                      background: selectedMessage.status === st ? 'rgba(233,195,73,0.1)' : 'transparent',
                                      color: selectedMessage.status === st ? '#e9c349' : '#8e9192',
                                    }}
                                  >
                                    {st}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Utility Actions */}
                            <div className="flex gap-3 mt-4 md:mt-0">
                              <a
                                href={mailtoUrl}
                                onClick={() => {
                                  if (selectedMessage.status !== 'replied') {
                                    handleUpdateContactStatus(selectedMessage._id, 'replied');
                                  }
                                }}
                                className="px-4 py-2 border border-[#e9c349]/30 hover:border-[#e9c349] text-[#e9c349] font-semibold text-[10px] uppercase tracking-widest flex items-center gap-1.5 transition-all duration-300 gold-glow"
                              >
                                <span className="material-symbols-outlined text-xs">reply</span>
                                Reply
                              </a>
                              <button
                                disabled={actionLoading}
                                onClick={() => handleDeleteContact(selectedMessage._id)}
                                className="px-4 py-2 border border-red-500/30 hover:border-red-500 hover:bg-red-950/20 text-red-400 font-semibold text-[10px] uppercase tracking-widest flex items-center gap-1.5 transition-colors cursor-pointer"
                              >
                                <span className="material-symbols-outlined text-xs">delete</span>
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })()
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
