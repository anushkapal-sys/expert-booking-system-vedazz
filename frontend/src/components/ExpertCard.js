import React from 'react';
import { useNavigate } from 'react-router-dom';

const StarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
);

const styles = {
  card: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    padding: '24px',
    cursor: 'pointer',
    transition: 'all 0.25s cubic-bezier(0.4,0,0.2,1)',
    position: 'relative',
    overflow: 'hidden',
  },
  topRow: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 16,
    marginBottom: 16,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 14,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 18,
    color: '#fff',
    flexShrink: 0,
    letterSpacing: '0.02em',
  },
  info: { flex: 1, minWidth: 0 },
  name: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 16,
    color: 'var(--ink)',
    marginBottom: 4,
    letterSpacing: '-0.3px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  categoryBadge: {
    display: 'inline-block',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    padding: '3px 9px',
    borderRadius: 99,
    background: 'var(--bg-subtle)',
    color: 'var(--ink-muted)',
  },
  rating: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    fontSize: 13,
    fontWeight: 600,
    color: '#d97706',
    marginLeft: 'auto',
    flexShrink: 0,
  },
  bio: {
    fontSize: 13.5,
    color: 'var(--ink-muted)',
    lineHeight: 1.6,
    marginBottom: 16,
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTop: '1px solid var(--border)',
  },
  exp: {
    fontSize: 12,
    color: 'var(--ink-muted)',
    fontWeight: 500,
  },
  expNum: { color: 'var(--ink)', fontWeight: 700, fontFamily: 'var(--font-display)' },
  rate: {
    fontSize: 13,
    color: 'var(--ink-muted)',
    fontWeight: 500,
  },
  rateNum: { color: 'var(--ink)', fontWeight: 700, fontSize: 16, fontFamily: 'var(--font-display)' },
  bookBtn: {
    background: 'var(--accent)',
    color: '#fff',
    border: 'none',
    borderRadius: 'var(--radius-sm)',
    padding: '9px 18px',
    fontSize: 13,
    fontWeight: 600,
    cursor: 'pointer',
    fontFamily: 'var(--font-body)',
    letterSpacing: '0.02em',
    transition: 'var(--transition)',
  },
  accentBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    borderRadius: '20px 20px 0 0',
    transition: 'opacity 0.3s',
    opacity: 0,
  },
};

export default function ExpertCard({ expert, index }) {
  const navigate = useNavigate();
  const [hovered, setHovered] = React.useState(false);

  return (
    <div
      style={{
        ...styles.card,
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered ? 'var(--shadow-lg)' : 'var(--shadow-sm)',
        animation: `fadeInUp 0.4s ${index * 0.07}s both`,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/experts/${expert._id}`)}
    >
      <div
        style={{
          ...styles.accentBar,
          background: expert.color,
          opacity: hovered ? 1 : 0,
        }}
      />
      <div style={styles.topRow}>
        <div style={{ ...styles.avatar, background: expert.color }}>
          {expert.initials}
        </div>
        <div style={styles.info}>
          <div style={styles.name}>{expert.name}</div>
          <span style={styles.categoryBadge}>{expert.category}</span>
        </div>
        <div style={styles.rating}>
          <StarIcon />
          {expert.rating}
          <span style={{ color: 'var(--ink-faint)', fontWeight: 400 }}>({expert.reviewCount})</span>
        </div>
      </div>
      <p style={styles.bio}>{expert.bio}</p>
      <div style={styles.footer}>
        <div>
          <div style={styles.exp}>
            <span style={styles.expNum}>{expert.experience}yrs</span> experience
          </div>
          <div style={styles.rate}>
            <span style={styles.rateNum}>₹{expert.hourlyRate * 83}</span>/session
          </div>
        </div>
        <button
          style={{
            ...styles.bookBtn,
            background: hovered ? expert.color : 'var(--ink)',
          }}
          onClick={e => { e.stopPropagation(); navigate(`/experts/${expert._id}`); }}
        >
          Book Session →
        </button>
      </div>
    </div>
  );
}
