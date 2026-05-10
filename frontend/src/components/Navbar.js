import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(248,246,241,0.92)',
    backdropFilter: 'blur(16px)',
    borderBottom: '1px solid var(--border)',
    transition: 'var(--transition)',
  },
  navInner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 24px',
    height: 68,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    textDecoration: 'none',
  },
  logoMark: {
    width: 36,
    height: 36,
    background: 'var(--accent)',
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: 16,
    letterSpacing: '-0.5px',
    flexShrink: 0,
  },
  logoText: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 18,
    color: 'var(--ink)',
    letterSpacing: '-0.5px',
  },
  logoSpan: {
    color: 'var(--accent)',
  },
  links: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
  },
  link: {
    fontFamily: 'var(--font-body)',
    fontWeight: 500,
    fontSize: 14,
    color: 'var(--ink-muted)',
    padding: '8px 14px',
    borderRadius: 'var(--radius-sm)',
    transition: 'var(--transition)',
    letterSpacing: '0.01em',
  },
  linkActive: {
    color: 'var(--ink)',
    background: 'var(--bg-subtle)',
  },
  bookingsBtn: {
    background: 'var(--ink)',
    color: '#fff',
    fontFamily: 'var(--font-body)',
    fontWeight: 500,
    fontSize: 14,
    padding: '9px 18px',
    borderRadius: 'var(--radius-sm)',
    transition: 'var(--transition)',
    letterSpacing: '0.01em',
    border: 'none',
    cursor: 'pointer',
  },
  liveDot: {
    width: 7,
    height: 7,
    background: '#22c55e',
    borderRadius: '50%',
    display: 'inline-block',
    marginRight: 6,
    animation: 'pulse-dot 2s ease-in-out infinite',
  },
  liveTag: {
    display: 'flex',
    alignItems: 'center',
    fontSize: 11,
    fontWeight: 600,
    color: '#166534',
    background: '#dcfce7',
    borderRadius: 99,
    padding: '3px 10px',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  }
};

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const isActive = (path) => location.pathname === path || (path !== '/' && location.pathname.startsWith(path));

  return (
    <nav style={{ ...styles.nav, boxShadow: scrolled ? 'var(--shadow-sm)' : 'none' }}>
      <div style={styles.navInner}>
        <Link to="/" style={styles.logo}>
          <div style={styles.logoMark}>EC</div>
          <span style={styles.logoText}>Expert<span style={styles.logoSpan}>Connect</span></span>
        </Link>

        <div style={styles.links}>
          <div style={styles.liveTag}>
            <span style={styles.liveDot} />
            Live
          </div>
          <Link
            to="/"
            style={{ ...styles.link, ...(isActive('/') && !isActive('/bookings') ? styles.linkActive : {}) }}
          >
            Experts
          </Link>
          <Link
            to="/bookings"
            style={{ ...styles.link, ...(isActive('/bookings') ? styles.linkActive : {}) }}
          >
            My Bookings
          </Link>
        </div>

        <button style={styles.bookingsBtn} onClick={() => navigate('/bookings')}
          onMouseEnter={e => { e.target.style.background = '#2d2b27'; }}
          onMouseLeave={e => { e.target.style.background = 'var(--ink)'; }}
        >
          View Bookings →
        </button>
      </div>
    </nav>
  );
}
