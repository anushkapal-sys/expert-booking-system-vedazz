import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockGetExpertById } from '../services/mockData';
import { useSocket } from '../context/SocketContext';
import { format, parseISO } from 'date-fns';

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
);

const styles = {
  page: { maxWidth: 1100, margin: '0 auto', padding: '40px 24px 80px' },
  backBtn: {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    fontSize: 14, fontWeight: 500, color: 'var(--ink-muted)',
    background: 'var(--bg-subtle)', border: 'none', borderRadius: 'var(--radius-sm)',
    padding: '8px 14px', cursor: 'pointer', marginBottom: 32,
    fontFamily: 'var(--font-body)', transition: 'var(--transition)',
    animation: 'fadeIn 0.3s both',
  },
  layout: { display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32, alignItems: 'start' },
  card: {
    background: 'var(--bg-card)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)', overflow: 'hidden',
    animation: 'fadeInUp 0.4s both',
  },
  cardHeader: {
    padding: '28px 28px 24px',
    borderBottom: '1px solid var(--border)',
  },
  expertTop: { display: 'flex', gap: 20, alignItems: 'flex-start', marginBottom: 20 },
  avatar: {
    width: 72, height: 72, borderRadius: 18,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24,
    color: '#fff', flexShrink: 0,
  },
  name: {
    fontFamily: 'var(--font-display)', fontWeight: 800,
    fontSize: 26, letterSpacing: '-0.8px', color: 'var(--ink)', marginBottom: 6,
  },
  meta: { display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' },
  badge: {
    fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
    padding: '4px 10px', borderRadius: 99, background: 'var(--bg-subtle)', color: 'var(--ink-muted)',
  },
  rating: {
    display: 'flex', alignItems: 'center', gap: 4,
    fontSize: 14, fontWeight: 600, color: '#d97706',
  },
  stats: {
    display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 16, padding: '20px 28px',
    borderBottom: '1px solid var(--border)',
  },
  stat: { textAlign: 'center' },
  statVal: {
    fontFamily: 'var(--font-display)', fontWeight: 800,
    fontSize: 22, color: 'var(--ink)', letterSpacing: '-0.5px',
  },
  statLabel: { fontSize: 12, color: 'var(--ink-muted)', fontWeight: 500, marginTop: 2 },
  bio: {
    padding: '24px 28px',
    fontSize: 14.5, color: 'var(--ink-muted)', lineHeight: 1.7,
    borderBottom: '1px solid var(--border)',
  },
  expertise: { padding: '20px 28px' },
  expertiseTitle: {
    fontSize: 12, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase',
    color: 'var(--ink-faint)', marginBottom: 12,
  },
  tags: { display: 'flex', gap: 8, flexWrap: 'wrap' },
  tag: {
    fontSize: 12, fontWeight: 500, padding: '5px 12px',
    borderRadius: 99, border: '1px solid var(--border)',
    color: 'var(--ink-muted)', background: 'var(--bg-subtle)',
  },
  slotsPanel: {
    background: 'var(--bg-card)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)', overflow: 'hidden',
    position: 'sticky', top: 88,
    animation: 'fadeInUp 0.4s 0.1s both',
  },
  slotsPanelHeader: {
    padding: '20px 20px 16px',
    borderBottom: '1px solid var(--border)',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  },
  slotsPanelTitle: {
    fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18,
    letterSpacing: '-0.4px', color: 'var(--ink)',
  },
  liveBadge: {
    display: 'flex', alignItems: 'center', gap: 5,
    fontSize: 11, fontWeight: 700, letterSpacing: '0.05em', textTransform: 'uppercase',
    color: '#166534', background: '#dcfce7', borderRadius: 99, padding: '3px 10px',
  },
  liveDot: {
    width: 6, height: 6, borderRadius: '50%', background: '#22c55e',
    animation: 'pulse-dot 2s infinite',
  },
  slotsBody: { padding: '16px 20px', maxHeight: 420, overflowY: 'auto' },
  dateGroup: { marginBottom: 20 },
  dateLabel: {
    fontSize: 11, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase',
    color: 'var(--ink-faint)', marginBottom: 10,
    display: 'flex', alignItems: 'center', gap: 8,
  },
  dateLabelLine: { flex: 1, height: 1, background: 'var(--border)' },
  slotsRow: { display: 'flex', flexWrap: 'wrap', gap: 8 },
  slotBtn: {
    padding: '7px 13px', borderRadius: 'var(--radius-sm)',
    fontSize: 13, fontWeight: 600,
    border: '1.5px solid var(--border)',
    background: 'var(--bg-card)', color: 'var(--ink)',
    cursor: 'pointer', transition: 'var(--transition)',
    fontFamily: 'var(--font-body)',
  },
  slotBtnSelected: {
    background: 'var(--ink)', color: '#fff', borderColor: 'var(--ink)',
  },
  slotBtnBooked: {
    background: 'var(--bg-subtle)', color: 'var(--ink-faint)',
    borderColor: 'var(--border)', cursor: 'not-allowed',
    textDecoration: 'line-through', opacity: 0.6,
  },
  bookNowBtn: {
    display: 'block', width: '100%', padding: '14px',
    background: 'var(--accent)', color: '#fff',
    borderRadius: 'var(--radius-sm)', border: 'none',
    fontSize: 15, fontWeight: 700, cursor: 'pointer',
    fontFamily: 'var(--font-display)', letterSpacing: '0.01em',
    transition: 'var(--transition)',
    margin: '16px 20px 20px',
    boxSizing: 'border-box',
    width: 'calc(100% - 40px)',
  },
  error: {
    background: '#fef2f2', border: '1px solid #fecaca',
    borderRadius: 'var(--radius)', padding: '24px',
    textAlign: 'center', color: '#dc2626', fontSize: 14,
  },
};

const SkeletonDetail = () => (
  <div style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 24px' }}>
    <div className="skeleton" style={{ height: 36, width: 100, borderRadius: 8, marginBottom: 32 }} />
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32 }}>
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20, padding: 28 }}>
        <div style={{ display: 'flex', gap: 20, marginBottom: 24 }}>
          <div className="skeleton" style={{ width: 72, height: 72, borderRadius: 18, flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div className="skeleton" style={{ height: 24, width: '50%', marginBottom: 12 }} />
            <div className="skeleton" style={{ height: 14, width: '30%' }} />
          </div>
        </div>
        {[...Array(4)].map((_, i) => (
          <div key={i} className="skeleton" style={{ height: 14, width: `${85 - i * 10}%`, marginBottom: 10 }} />
        ))}
      </div>
      <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 20, padding: 24 }}>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="skeleton" style={{ height: 36, borderRadius: 8, marginBottom: 10 }} />
        ))}
      </div>
    </div>
  </div>
);

export default function ExpertDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isSlotBooked, bookedSlots } = useSocket();
  const [expert, setExpert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedSlot, setSelectedSlot] = useState(null);

  useEffect(() => {
    setLoading(true);
    mockGetExpertById(id)
      .then(setExpert)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <SkeletonDetail />;
  if (error) return <div style={{ ...styles.page, paddingTop: 80 }}><div style={styles.error}>⚠ {error}</div></div>;
  if (!expert) return null;

  // Group slots by date
  const slotsByDate = {};
  (expert.slots || []).forEach(slot => {
    if (!slotsByDate[slot.date]) slotsByDate[slot.date] = { label: slot.displayDate, slots: [] };
    slotsByDate[slot.date].slots.push(slot);
  });

  const handleBook = () => {
    if (!selectedSlot) return;
    navigate(`/book/${expert._id}`, {
      state: {
        expert,
        slot: selectedSlot,
      }
    });
  };

  return (
    <div style={styles.page}>
      <button
        style={styles.backBtn}
        onClick={() => navigate(-1)}
        onMouseEnter={e => e.target.style.background = 'var(--border)'}
        onMouseLeave={e => e.target.style.background = 'var(--bg-subtle)'}
      >
        ← Back to Experts
      </button>

      <div style={styles.layout}>
        {/* Left: Expert Info */}
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <div style={styles.expertTop}>
              <div style={{ ...styles.avatar, background: expert.color }}>{expert.initials}</div>
              <div>
                <div style={styles.name}>{expert.name}</div>
                <div style={styles.meta}>
                  <span style={styles.badge}>{expert.category}</span>
                  <span style={styles.rating}><StarIcon /> {expert.rating} <span style={{ color: 'var(--ink-faint)', fontWeight: 400 }}>({expert.reviewCount} reviews)</span></span>
                </div>
              </div>
            </div>
          </div>

          <div style={styles.stats}>
            <div style={styles.stat}>
              <div style={styles.statVal}>{expert.experience}+</div>
              <div style={styles.statLabel}>Years Exp.</div>
            </div>
            <div style={styles.stat}>
              <div style={styles.statVal}>{expert.reviewCount}</div>
              <div style={styles.statLabel}>Sessions</div>
            </div>
            <div style={styles.stat}>
              <div style={{ ...styles.statVal, color: 'var(--accent)' }}>₹{expert.hourlyRate * 83}</div>
              <div style={styles.statLabel}>Per Session</div>
            </div>
          </div>

          <div style={styles.bio}>
            <strong style={{ fontWeight: 600, color: 'var(--ink)', display: 'block', marginBottom: 8 }}>About</strong>
            {expert.bio}
          </div>

          <div style={styles.expertise}>
            <div style={styles.expertiseTitle}>Areas of Expertise</div>
            <div style={styles.tags}>
              {expert.expertise.map(tag => <span key={tag} style={styles.tag}>{tag}</span>)}
            </div>
          </div>
        </div>

        {/* Right: Slots */}
        <div style={styles.slotsPanel}>
          <div style={styles.slotsPanelHeader}>
            <span style={styles.slotsPanelTitle}>Available Slots</span>
            <span style={styles.liveBadge}>
              <span style={styles.liveDot} /> Live
            </span>
          </div>

          <div style={styles.slotsBody}>
            {Object.entries(slotsByDate).map(([date, { label, slots }]) => (
              <div key={date} style={styles.dateGroup}>
                <div style={styles.dateLabel}>
                  <span>{label}</span>
                  <div style={styles.dateLabelLine} />
                </div>
                <div style={styles.slotsRow}>
                  {slots.map(slot => {
                    const booked = slot.isBooked || isSlotBooked(expert._id, slot.id);
                    const selected = selectedSlot?.id === slot.id;
                    return (
                      <button
                        key={slot.id}
                        style={{
                          ...styles.slotBtn,
                          ...(booked ? styles.slotBtnBooked : {}),
                          ...(selected && !booked ? styles.slotBtnSelected : {}),
                        }}
                        onClick={() => !booked && setSelectedSlot(slot)}
                        disabled={booked}
                      >
                        {slot.time}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {selectedSlot && (
            <div style={{ padding: '0 20px', marginBottom: 8 }}>
              <div style={{
                background: 'var(--accent-light)', borderRadius: 'var(--radius-sm)',
                padding: '10px 14px', fontSize: 13, color: 'var(--accent)', fontWeight: 500,
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <span>📅</span>
                {selectedSlot.displayDate} at {selectedSlot.time}
              </div>
            </div>
          )}

          <button
            style={{
              ...styles.bookNowBtn,
              opacity: selectedSlot ? 1 : 0.5,
              cursor: selectedSlot ? 'pointer' : 'not-allowed',
            }}
            onClick={handleBook}
            disabled={!selectedSlot}
            onMouseEnter={e => { if (selectedSlot) e.target.style.background = 'var(--accent-hover)'; }}
            onMouseLeave={e => e.target.style.background = 'var(--accent)'}
          >
            {selectedSlot ? 'Continue to Booking →' : 'Select a time slot'}
          </button>
        </div>
      </div>
    </div>
  );
}
