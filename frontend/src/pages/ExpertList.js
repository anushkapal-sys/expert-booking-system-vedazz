import React, { useState, useEffect, useCallback, useRef } from 'react';
import ExpertCard from '../components/ExpertCard';
import { mockGetExperts, CATEGORIES } from '../services/mockData';

const styles = {
  page: { maxWidth: 1200, margin: '0 auto', padding: '40px 24px 80px' },
  hero: { marginBottom: 48, animation: 'fadeInUp 0.5s both' },
  heroEyebrow: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
    color: 'var(--accent)',
    marginBottom: 16,
  },
  heroTitle: {
    fontFamily: 'var(--font-display)',
    fontWeight: 800,
    fontSize: 'clamp(36px, 5vw, 56px)',
    color: 'var(--ink)',
    letterSpacing: '-2px',
    lineHeight: 1.05,
    marginBottom: 16,
  },
  heroSubtitle: {
    fontSize: 17,
    color: 'var(--ink-muted)',
    lineHeight: 1.6,
    maxWidth: 500,
  },
  controls: {
    display: 'flex',
    gap: 12,
    marginBottom: 32,
    flexWrap: 'wrap',
    alignItems: 'center',
    animation: 'fadeInUp 0.5s 0.1s both',
  },
  searchWrap: {
    position: 'relative',
    flex: '1 1 260px',
  },
  searchIcon: {
    position: 'absolute',
    left: 14,
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--ink-faint)',
    pointerEvents: 'none',
  },
  searchInput: {
    width: '100%',
    padding: '12px 16px 12px 44px',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    fontSize: 14,
    color: 'var(--ink)',
    outline: 'none',
    transition: 'var(--transition)',
    fontFamily: 'var(--font-body)',
  },
  filters: { display: 'flex', gap: 8, flexWrap: 'wrap' },
  filterBtn: {
    padding: '9px 16px',
    borderRadius: 99,
    fontSize: 13,
    fontWeight: 500,
    border: '1px solid var(--border)',
    background: 'var(--bg-card)',
    color: 'var(--ink-muted)',
    cursor: 'pointer',
    transition: 'var(--transition)',
    fontFamily: 'var(--font-body)',
  },
  filterBtnActive: {
    background: 'var(--ink)',
    color: '#fff',
    borderColor: 'var(--ink)',
  },
  resultsMeta: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
    animation: 'fadeIn 0.4s 0.2s both',
  },
  resultsCount: { fontSize: 14, color: 'var(--ink-muted)', fontWeight: 500 },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
    gap: 20,
    marginBottom: 40,
  },
  skeletonCard: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)',
    padding: 24,
  },
  pagination: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    animation: 'fadeInUp 0.4s 0.3s both',
  },
  pageBtn: {
    width: 40,
    height: 40,
    borderRadius: 'var(--radius-sm)',
    border: '1px solid var(--border)',
    background: 'var(--bg-card)',
    color: 'var(--ink-muted)',
    fontSize: 14,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'var(--transition)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'var(--font-body)',
  },
  pageBtnActive: {
    background: 'var(--ink)',
    color: '#fff',
    borderColor: 'var(--ink)',
  },
  empty: {
    textAlign: 'center',
    padding: '80px 20px',
    color: 'var(--ink-muted)',
    animation: 'fadeIn 0.4s both',
  },
  emptyIcon: { fontSize: 48, marginBottom: 16 },
  emptyTitle: {
    fontFamily: 'var(--font-display)',
    fontWeight: 700,
    fontSize: 20,
    color: 'var(--ink)',
    marginBottom: 8,
  },
  error: {
    background: '#fef2f2',
    border: '1px solid #fecaca',
    borderRadius: 'var(--radius)',
    padding: '20px 24px',
    color: '#dc2626',
    display: 'flex',
    alignItems: 'center',
    gap: 12,
    fontSize: 14,
    fontWeight: 500,
    marginBottom: 24,
    animation: 'fadeIn 0.3s both',
  },
};

const SkeletonCard = () => (
  <div style={styles.skeletonCard}>
    <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
      <div className="skeleton" style={{ width: 52, height: 52, borderRadius: 14, flexShrink: 0 }} />
      <div style={{ flex: 1 }}>
        <div className="skeleton" style={{ height: 16, width: '60%', marginBottom: 8 }} />
        <div className="skeleton" style={{ height: 12, width: '40%' }} />
      </div>
    </div>
    <div className="skeleton" style={{ height: 13, width: '100%', marginBottom: 8 }} />
    <div className="skeleton" style={{ height: 13, width: '80%', marginBottom: 20 }} />
    <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <div className="skeleton" style={{ height: 12, width: 70, marginBottom: 6 }} />
        <div className="skeleton" style={{ height: 20, width: 90 }} />
      </div>
      <div className="skeleton" style={{ height: 36, width: 120, borderRadius: 8 }} />
    </div>
  </div>
);

export default function ExpertList() {
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const searchTimeout = useRef(null);
  const LIMIT = 6;

  const fetchExperts = useCallback(async (s, cat, p) => {
    setLoading(true);
    setError('');
    try {
      const res = await mockGetExperts({ search: s, category: cat, page: p, limit: LIMIT });
      setExperts(res.data);
      setTotalPages(res.totalPages);
      setTotal(res.total);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => {
      setPage(1);
      fetchExperts(search, category, 1);
    }, 350);
    return () => clearTimeout(searchTimeout.current);
  }, [search, category]);

  useEffect(() => {
    fetchExperts(search, category, page);
  }, [page]);

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    setPage(1);
  };

  return (
    <div style={styles.page}>
      <div style={styles.hero}>
        <div style={styles.heroEyebrow}>
          <span>✦</span>
          Expert Sessions
        </div>
        <h1 style={styles.heroTitle}>
          Learn from the<br />
          <span style={{ color: 'var(--accent)' }}>best minds</span>
        </h1>
        <p style={styles.heroSubtitle}>
          Book 1-on-1 sessions with top industry experts. Real conversations, real outcomes.
        </p>
      </div>

      <div style={styles.controls}>
        <div style={styles.searchWrap}>
          <span style={styles.searchIcon}>
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
            </svg>
          </span>
          <input
            style={styles.searchInput}
            placeholder="Search experts by name…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            onFocus={e => { e.target.style.borderColor = 'var(--ink)'; e.target.style.boxShadow = '0 0 0 3px rgba(15,13,10,0.06)'; }}
            onBlur={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.boxShadow = 'none'; }}
          />
        </div>
        <div style={styles.filters}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              style={{ ...styles.filterBtn, ...(category === cat ? styles.filterBtnActive : {}) }}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div style={styles.error}>
          <span>⚠</span> {error}
        </div>
      )}

      <div style={styles.resultsMeta}>
        <span style={styles.resultsCount}>
          {loading ? 'Loading experts…' : `${total} expert${total !== 1 ? 's' : ''} found`}
        </span>
      </div>

      <div style={styles.grid}>
        {loading
          ? Array.from({ length: LIMIT }, (_, i) => <SkeletonCard key={i} />)
          : experts.length > 0
            ? experts.map((expert, i) => <ExpertCard key={expert._id} expert={expert} index={i} />)
            : (
              <div style={{ ...styles.empty, gridColumn: '1 / -1' }}>
                <div style={styles.emptyIcon}>🔍</div>
                <div style={styles.emptyTitle}>No experts found</div>
                <p>Try adjusting your search or filters</p>
              </div>
            )
        }
      </div>

      {!loading && totalPages > 1 && (
        <div style={styles.pagination}>
          <button
            style={{ ...styles.pageBtn, opacity: page === 1 ? 0.4 : 1 }}
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            ←
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button
              key={p}
              style={{ ...styles.pageBtn, ...(page === p ? styles.pageBtnActive : {}) }}
              onClick={() => setPage(p)}
            >
              {p}
            </button>
          ))}
          <button
            style={{ ...styles.pageBtn, opacity: page === totalPages ? 0.4 : 1 }}
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}
