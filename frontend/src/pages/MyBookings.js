import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockGetBookingsByEmail } from '../services/mockData';
import { format, parseISO } from 'date-fns';

const STATUS_CONFIG = {
  Pending: { color: '#d97706', bg: '#fef3c7', label: 'Pending', icon: '⏳' },
  Confirmed: { color: '#059669', bg: '#d1fae5', label: 'Confirmed', icon: '✓' },
  Completed: { color: '#6366f1', bg: '#ede9fe', label: 'Completed', icon: '★' },
};

const styles = {
  page: { maxWidth: 860, margin: '0 auto', padding: '40px 24px 80px' },
  header: { marginBottom: 36, animation: 'fadeInUp 0.4s both' },
  eyebrow: {
    fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
    color: 'var(--accent)', marginBottom: 10,
  },
  title: {
    fontFamily: 'var(--font-display)', fontWeight: 800,
    fontSize: 36, letterSpacing: '-1px', color: 'var(--ink)', marginBottom: 8,
  },
  subtitle: { fontSize: 15, color: 'var(--ink-muted)' },
  lookupCard: {
    background: 'var(--bg-card)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)', padding: 28, marginBottom: 32,
    animation: 'fadeInUp 0.4s 0.05s both',
  },
  lookupTitle: {
    fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17,
    color: 'var(--ink)', marginBottom: 16, letterSpacing: '-0.3px',
  },
  lookupRow: { display: 'flex', gap: 12, alignItems: 'flex-start' },
  inputWrap: { flex: 1, position: 'relative' },
  inputIcon: {
    position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)',
    color: 'var(--ink-faint)', pointerEvents: 'none',
  },
  input: {
    width: '100%', padding: '12px 16px 12px 42px',
    background: 'var(--bg-subtle)', border: '1.5px solid var(--border)',
    borderRadius: 'var(--radius-sm)', fontSize: 14, color: 'var(--ink)',
    outline: 'none', transition: 'var(--transition)', fontFamily: 'var(--font-body)',
  },
  lookupBtn: {
    padding: '12px 22px', background: 'var(--ink)', color: '#fff',
    borderRadius: 'var(--radius-sm)', border: 'none',
    fontSize: 14, fontWeight: 600, cursor: 'pointer',
    fontFamily: 'var(--font-body)', transition: 'var(--transition)',
    whiteSpace: 'nowrap', flexShrink: 0,
  },
  errorBanner: {
    background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 'var(--radius-sm)',
    padding: '12px 14px', fontSize: 13, color: '#dc2626', fontWeight: 500,
    marginTop: 12, display: 'flex', alignItems: 'center', gap: 8,
  },
  filterRow: {
    display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap',
    animation: 'fadeIn 0.4s 0.1s both',
  },
  filterChip: {
    padding: '7px 14px', borderRadius: 99, fontSize: 13, fontWeight: 500,
    border: '1px solid var(--border)', background: 'var(--bg-card)',
    color: 'var(--ink-muted)', cursor: 'pointer', transition: 'var(--transition)',
    fontFamily: 'var(--font-body)',
  },
  filterChipActive: { background: 'var(--ink)', color: '#fff', borderColor: 'var(--ink)' },
  list: { display: 'flex', flexDirection: 'column', gap: 14 },
  bookingCard: {
    background: 'var(--bg-card)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)', padding: '22px 24px',
    transition: 'var(--transition)', position: 'relative',
    overflow: 'hidden',
  },
  bookingCardTop: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
    gap: 12, marginBottom: 16,
  },
  expertInfo: { display: 'flex', gap: 14, alignItems: 'center' },
  miniAvatar: {
    width: 44, height: 44, borderRadius: 11,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14,
    color: '#fff', flexShrink: 0,
  },
  expertName: {
    fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16,
    color: 'var(--ink)', marginBottom: 3, letterSpacing: '-0.2px',
  },
  expertCat: { fontSize: 12, color: 'var(--ink-muted)', fontWeight: 500 },
  statusBadge: {
    display: 'flex', alignItems: 'center', gap: 5,
    padding: '5px 12px', borderRadius: 99, fontSize: 12, fontWeight: 700,
    letterSpacing: '0.03em', flexShrink: 0,
  },
  metaRow: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
    gap: 12, padding: '14px 0', borderTop: '1px solid var(--border)',
  },
  metaItem: {},
  metaLabel: { fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-faint)', marginBottom: 3 },
  metaValue: { fontSize: 14, color: 'var(--ink)', fontWeight: 500 },
  bookingId: { fontSize: 11, color: 'var(--ink-faint)', fontFamily: 'monospace' },
  notes: {
    marginTop: 12, padding: '10px 14px',
    background: 'var(--bg-subtle)', borderRadius: 'var(--radius-sm)',
    fontSize: 13, color: 'var(--ink-muted)', lineHeight: 1.6,
  },
  empty: {
    textAlign: 'center', padding: '60px 24px',
    animation: 'fadeIn 0.4s both',
  },
  emptyIcon: { fontSize: 52, marginBottom: 16 },
  emptyTitle: {
    fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20,
    color: 'var(--ink)', marginBottom: 8,
  },
  emptyDesc: { fontSize: 14, color: 'var(--ink-muted)', marginBottom: 24 },
  browseBtn: {
    display: 'inline-flex', alignItems: 'center', gap: 6,
    padding: '12px 22px', background: 'var(--ink)', color: '#fff',
    borderRadius: 'var(--radius-sm)', border: 'none',
    fontSize: 14, fontWeight: 600, cursor: 'pointer',
    fontFamily: 'var(--font-body)', transition: 'var(--transition)',
  },
  spinner: {
    width: 18, height: 18, border: '2.5px solid rgba(15,13,10,0.1)',
    borderTopColor: 'var(--ink)', borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
    margin: '40px auto', display: 'block',
  },
  statsRow: {
    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 12, marginBottom: 28, animation: 'fadeInUp 0.4s 0.1s both',
  },
  statCard: {
    background: 'var(--bg-card)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '16px 20px',
    textAlign: 'center',
  },
  statVal: {
    fontFamily: 'var(--font-display)', fontWeight: 800,
    fontSize: 28, letterSpacing: '-0.8px', color: 'var(--ink)',
  },
  statLabel: { fontSize: 12, color: 'var(--ink-muted)', fontWeight: 500, marginTop: 2 },
  accentBar: {
    position: 'absolute', left: 0, top: 0, bottom: 0,
    width: 4, borderRadius: '14px 0 0 14px',
  },
};

const MOCK_EXPERT_COLORS = {
  e1: '#e85d2f', e2: '#1a7f6e', e3: '#c4912a', e4: '#7c3aed',
  e5: '#db2777', e6: '#0284c7', e7: '#059669', e8: '#d97706',
};

const getInitials = (name) => name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

export default function MyBookings() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [inputEmail, setInputEmail] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');

  const handleLookup = async (e) => {
    e.preventDefault();
    const trimmed = inputEmail.trim().toLowerCase();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    setLoading(true);
    setSearched(false);
    try {
      const data = await mockGetBookingsByEmail(trimmed);
      setBookings(data);
      setEmail(trimmed);
      setSearched(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filtered = filter === 'All' ? bookings : bookings.filter(b => b.status === filter);

  const stats = {
    total: bookings.length,
    confirmed: bookings.filter(b => b.status === 'Confirmed').length,
    pending: bookings.filter(b => b.status === 'Pending').length,
  };

  const formatDate = (dateStr) => {
    try { return format(parseISO(dateStr), 'EEE, MMM d, yyyy'); }
    catch { return dateStr; }
  };

  const getExpertColor = (id) => MOCK_EXPERT_COLORS[id] || '#0f0d0a';

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <div style={styles.eyebrow}>✦ Your Sessions</div>
        <h1 style={styles.title}>My Bookings</h1>
        <p style={styles.subtitle}>Track all your expert sessions in one place</p>
      </div>

      <div style={styles.lookupCard}>
        <div style={styles.lookupTitle}>Look up your bookings</div>
        <form onSubmit={handleLookup} noValidate>
          <div style={styles.lookupRow}>
            <div style={styles.inputWrap}>
              <span style={styles.inputIcon}>
                <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </span>
              <input
                style={styles.input}
                type="email"
                placeholder="Enter the email used while booking…"
                value={inputEmail}
                onChange={e => { setInputEmail(e.target.value); setError(''); }}
                onFocus={e => { e.target.style.borderColor = 'var(--ink)'; e.target.style.background = '#fff'; e.target.style.boxShadow = '0 0 0 3px rgba(15,13,10,0.06)'; }}
                onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.background = 'var(--bg-subtle)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <button
              type="submit"
              style={styles.lookupBtn}
              disabled={loading}
              onMouseEnter={e => e.target.style.background = '#2d2b27'}
              onMouseLeave={e => e.target.style.background = 'var(--ink)'}
            >
              {loading ? '…' : 'Find Bookings'}
            </button>
          </div>
          {error && <div style={styles.errorBanner}>⚠ {error}</div>}
        </form>
      </div>

      {loading && <div style={styles.spinner} />}

      {searched && !loading && (
        <>
          {bookings.length > 0 && (
            <>
              <div style={styles.statsRow}>
                <div style={styles.statCard}>
                  <div style={styles.statVal}>{stats.total}</div>
                  <div style={styles.statLabel}>Total Bookings</div>
                </div>
                <div style={styles.statCard}>
                  <div style={{ ...styles.statVal, color: '#059669' }}>{stats.confirmed}</div>
                  <div style={styles.statLabel}>Confirmed</div>
                </div>
                <div style={styles.statCard}>
                  <div style={{ ...styles.statVal, color: '#d97706' }}>{stats.pending}</div>
                  <div style={styles.statLabel}>Pending</div>
                </div>
              </div>

              <div style={styles.filterRow}>
                {['All', 'Pending', 'Confirmed', 'Completed'].map(s => (
                  <button
                    key={s}
                    style={{ ...styles.filterChip, ...(filter === s ? styles.filterChipActive : {}) }}
                    onClick={() => setFilter(s)}
                  >{s} {s !== 'All' && bookings.filter(b => b.status === s).length > 0 && `(${bookings.filter(b => b.status === s).length})`}</button>
                ))}
              </div>
            </>
          )}

          {filtered.length === 0 ? (
            <div style={styles.empty}>
              <div style={styles.emptyIcon}>{bookings.length === 0 ? '📭' : '🔍'}</div>
              <div style={styles.emptyTitle}>
                {bookings.length === 0 ? 'No bookings found' : `No ${filter} bookings`}
              </div>
              <p style={styles.emptyDesc}>
                {bookings.length === 0
                  ? `No bookings found for ${email}. Double-check the email or book a new session.`
                  : `You have no bookings with status "${filter}" yet.`}
              </p>
              <button
                style={styles.browseBtn}
                onClick={() => navigate('/')}
                onMouseEnter={e => e.target.style.background = '#2d2b27'}
                onMouseLeave={e => e.target.style.background = 'var(--ink)'}
              >Browse Experts →</button>
            </div>
          ) : (
            <div style={styles.list}>
              {filtered.map((booking, i) => {
                const status = STATUS_CONFIG[booking.status] || STATUS_CONFIG.Pending;
                const color = getExpertColor(booking.expertId);
                return (
                  <div
                    key={booking._id}
                    style={{
                      ...styles.bookingCard,
                      animation: `fadeInUp 0.4s ${i * 0.06}s both`,
                    }}
                  >
                    <div style={{ ...styles.accentBar, background: color }} />
                    <div style={{ paddingLeft: 12 }}>
                      <div style={styles.bookingCardTop}>
                        <div style={styles.expertInfo}>
                          <div style={{ ...styles.miniAvatar, background: color }}>
                            {getInitials(booking.expertName || 'EX')}
                          </div>
                          <div>
                            <div style={styles.expertName}>{booking.expertName || 'Expert'}</div>
                            <div style={styles.bookingId}>#{booking._id}</div>
                          </div>
                        </div>
                        <div style={{
                          ...styles.statusBadge,
                          background: status.bg, color: status.color,
                        }}>
                          <span>{status.icon}</span>
                          {status.label}
                        </div>
                      </div>

                      <div style={styles.metaRow}>
                        <div style={styles.metaItem}>
                          <div style={styles.metaLabel}>Date</div>
                          <div style={styles.metaValue}>{formatDate(booking.date)}</div>
                        </div>
                        <div style={styles.metaItem}>
                          <div style={styles.metaLabel}>Time</div>
                          <div style={styles.metaValue}>{booking.timeSlot}</div>
                        </div>
                        <div style={styles.metaItem}>
                          <div style={styles.metaLabel}>Name</div>
                          <div style={styles.metaValue}>{booking.name}</div>
                        </div>
                        <div style={styles.metaItem}>
                          <div style={styles.metaLabel}>Phone</div>
                          <div style={styles.metaValue}>{booking.phone}</div>
                        </div>
                      </div>

                      {booking.notes && (
                        <div style={styles.notes}>
                          <strong style={{ fontWeight: 600, color: 'var(--ink)', fontSize: 12 }}>Notes: </strong>
                          {booking.notes}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {!searched && !loading && (
        <div style={{ textAlign: 'center', padding: '48px 24px', animation: 'fadeIn 0.5s 0.3s both' }}>
          <div style={{ fontSize: 52, marginBottom: 16 }}>📋</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: 'var(--ink)', marginBottom: 8 }}>
            Enter your email to get started
          </div>
          <p style={{ fontSize: 14, color: 'var(--ink-muted)' }}>
            We'll show all the sessions you've booked
          </p>
        </div>
      )}
    </div>
  );
}
