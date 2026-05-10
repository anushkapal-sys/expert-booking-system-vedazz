import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { mockCreateBooking } from '../services/mockData';
import { useSocket } from '../context/SocketContext';

const styles = {
  page: { maxWidth: 800, margin: '0 auto', padding: '40px 24px 80px' },
  backBtn: {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    fontSize: 14, fontWeight: 500, color: 'var(--ink-muted)',
    background: 'var(--bg-subtle)', border: 'none', borderRadius: 'var(--radius-sm)',
    padding: '8px 14px', cursor: 'pointer', marginBottom: 32,
    fontFamily: 'var(--font-body)', transition: 'var(--transition)',
  },
  header: { marginBottom: 32, animation: 'fadeInUp 0.4s both' },
  eyebrow: {
    fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
    color: 'var(--accent)', marginBottom: 10,
  },
  title: {
    fontFamily: 'var(--font-display)', fontWeight: 800,
    fontSize: 32, letterSpacing: '-1px', color: 'var(--ink)', marginBottom: 8,
  },
  subtitle: { fontSize: 15, color: 'var(--ink-muted)' },
  layout: { display: 'grid', gridTemplateColumns: '1fr 300px', gap: 28, alignItems: 'start' },
  form: {
    background: 'var(--bg-card)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)', padding: 28,
    animation: 'fadeInUp 0.4s 0.05s both',
  },
  summaryCard: {
    background: 'var(--bg-card)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)', padding: 24, position: 'sticky', top: 88,
    animation: 'fadeInUp 0.4s 0.1s both',
  },
  summaryTitle: {
    fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16,
    color: 'var(--ink)', marginBottom: 20, letterSpacing: '-0.3px',
  },
  summaryAvatar: {
    width: 48, height: 48, borderRadius: 12,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16,
    color: '#fff', marginBottom: 12,
  },
  summaryName: {
    fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17,
    color: 'var(--ink)', marginBottom: 4,
  },
  summaryCategory: { fontSize: 12, color: 'var(--ink-muted)', fontWeight: 500, marginBottom: 20 },
  summaryDivider: { height: 1, background: 'var(--border)', margin: '16px 0' },
  summaryRow: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    fontSize: 13, marginBottom: 10,
  },
  summaryLabel: { color: 'var(--ink-muted)', fontWeight: 500 },
  summaryValue: { color: 'var(--ink)', fontWeight: 600 },
  slotBadge: {
    background: 'var(--accent-light)', color: 'var(--accent)',
    padding: '10px 14px', borderRadius: 'var(--radius-sm)',
    fontSize: 13, fontWeight: 600, textAlign: 'center', marginBottom: 20,
    display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'center',
  },
  formGroup: { marginBottom: 20 },
  label: {
    display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--ink)',
    marginBottom: 6, letterSpacing: '0.01em',
  },
  required: { color: 'var(--accent)', marginLeft: 3 },
  input: {
    width: '100%', padding: '12px 14px',
    background: 'var(--bg-subtle)', border: '1.5px solid var(--border)',
    borderRadius: 'var(--radius-sm)', fontSize: 14, color: 'var(--ink)',
    outline: 'none', transition: 'var(--transition)',
    fontFamily: 'var(--font-body)',
  },
  textarea: {
    width: '100%', padding: '12px 14px', minHeight: 100, resize: 'vertical',
    background: 'var(--bg-subtle)', border: '1.5px solid var(--border)',
    borderRadius: 'var(--radius-sm)', fontSize: 14, color: 'var(--ink)',
    outline: 'none', transition: 'var(--transition)',
    fontFamily: 'var(--font-body)', lineHeight: 1.6,
  },
  errorText: { fontSize: 12, color: '#dc2626', marginTop: 4, fontWeight: 500 },
  row2: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 },
  submitBtn: {
    width: '100%', padding: '15px',
    background: 'var(--accent)', color: '#fff',
    borderRadius: 'var(--radius-sm)', border: 'none',
    fontSize: 15, fontWeight: 700, cursor: 'pointer',
    fontFamily: 'var(--font-display)', letterSpacing: '0.01em',
    transition: 'var(--transition)', marginTop: 8,
  },
  spinner: {
    width: 18, height: 18, border: '2.5px solid rgba(255,255,255,0.3)',
    borderTopColor: '#fff', borderRadius: '50%',
    animation: 'spin 0.7s linear infinite',
    display: 'inline-block', verticalAlign: 'middle', marginRight: 8,
  },
  successOverlay: {
    position: 'fixed', inset: 0, background: 'rgba(15,13,10,0.5)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 200, padding: 24, backdropFilter: 'blur(4px)',
    animation: 'fadeIn 0.3s both',
  },
  successCard: {
    background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)',
    padding: '40px 36px', maxWidth: 440, width: '100%',
    textAlign: 'center', animation: 'fadeInUp 0.4s both',
    boxShadow: 'var(--shadow-lg)',
  },
  successIcon: {
    width: 72, height: 72, borderRadius: '50%',
    background: 'linear-gradient(135deg, #22c55e, #16a34a)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: 32, margin: '0 auto 20px',
  },
  successTitle: {
    fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 26,
    letterSpacing: '-0.8px', color: 'var(--ink)', marginBottom: 10,
  },
  successMsg: { fontSize: 15, color: 'var(--ink-muted)', lineHeight: 1.6, marginBottom: 28 },
  successBtns: { display: 'flex', gap: 12, justifyContent: 'center' },
  successBtn: {
    padding: '11px 22px', borderRadius: 'var(--radius-sm)',
    fontSize: 14, fontWeight: 600, cursor: 'pointer',
    fontFamily: 'var(--font-body)', transition: 'var(--transition)',
  },
};

const validate = (fields) => {
  const errs = {};
  if (!fields.name.trim()) errs.name = 'Name is required';
  else if (fields.name.trim().length < 2) errs.name = 'Name must be at least 2 characters';

  if (!fields.email.trim()) errs.email = 'Email is required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) errs.email = 'Enter a valid email address';

  if (!fields.phone.trim()) errs.phone = 'Phone number is required';
  else if (!/^[6-9]\d{9}$/.test(fields.phone.replace(/\s/g, ''))) errs.phone = 'Enter a valid 10-digit Indian mobile number';

  return errs;
};

export default function BookingForm() {
  const { expertId } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const { emitSlotBooked } = useSocket();

  const expert = state?.expert;
  const slot = state?.slot;

  const [fields, setFields] = useState({ name: '', email: '', phone: '', notes: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [success, setSuccess] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const handleChange = (field, value) => {
    setFields(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: '' }));
    setApiError('');
  };

  const inputFocus = (e) => {
    e.target.style.borderColor = 'var(--ink)';
    e.target.style.background = '#fff';
    e.target.style.boxShadow = '0 0 0 3px rgba(15,13,10,0.06)';
  };
  const inputBlur = (e) => {
    e.target.style.borderColor = 'var(--border)';
    e.target.style.background = 'var(--bg-subtle)';
    e.target.style.boxShadow = 'none';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(fields);
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    setApiError('');
    try {
      const booking = await mockCreateBooking({
        expertId: expert._id,
        date: slot.date,
        timeSlot: slot.time,
        name: fields.name.trim(),
        email: fields.email.trim().toLowerCase(),
        phone: fields.phone.trim(),
        notes: fields.notes.trim(),
      });
      emitSlotBooked(expert._id, slot.id);
      setBookingRef(booking._id);
      setSuccess(true);
    } catch (err) {
      setApiError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!expert || !slot) {
    return (
      <div style={styles.page}>
        <div style={{ textAlign: 'center', padding: '80px 20px' }}>
          <div style={{ fontSize: 40, marginBottom: 16 }}>😕</div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, marginBottom: 12 }}>
            No slot selected
          </div>
          <p style={{ color: 'var(--ink-muted)', marginBottom: 24 }}>Please go back and select an expert and time slot.</p>
          <button
            style={{ ...styles.submitBtn, width: 'auto', padding: '12px 24px' }}
            onClick={() => navigate('/')}
          >← Browse Experts</button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      {success && (
        <div style={styles.successOverlay}>
          <div style={styles.successCard}>
            <div style={styles.successIcon}>✓</div>
            <div style={styles.successTitle}>Booking Confirmed!</div>
            <p style={styles.successMsg}>
              Your session with <strong>{expert.name}</strong> on{' '}
              <strong>{slot.displayDate} at {slot.time}</strong> has been successfully booked.
              A confirmation will be sent to <strong>{fields.email}</strong>.
            </p>
            <div style={{ fontSize: 12, color: 'var(--ink-faint)', marginBottom: 24 }}>
              Booking ID: <span style={{ fontFamily: 'monospace', color: 'var(--ink-muted)' }}>{bookingRef}</span>
            </div>
            <div style={styles.successBtns}>
              <button
                style={{ ...styles.successBtn, background: 'var(--bg-subtle)', color: 'var(--ink)', border: '1px solid var(--border)' }}
                onClick={() => navigate('/')}
              >Browse More</button>
              <button
                style={{ ...styles.successBtn, background: 'var(--ink)', color: '#fff', border: 'none' }}
                onClick={() => navigate('/bookings')}
              >My Bookings →</button>
            </div>
          </div>
        </div>
      )}

      <button style={styles.backBtn} onClick={() => navigate(-1)}
        onMouseEnter={e => e.target.style.background = 'var(--border)'}
        onMouseLeave={e => e.target.style.background = 'var(--bg-subtle)'}
      >← Back</button>

      <div style={styles.header}>
        <div style={styles.eyebrow}>✦ Booking Session</div>
        <h1 style={styles.title}>Complete your booking</h1>
        <p style={styles.subtitle}>Fill in your details to confirm the session</p>
      </div>

      <div style={styles.layout}>
        <form style={styles.form} onSubmit={handleSubmit} noValidate>
          {apiError && (
            <div style={{
              background: '#fef2f2', border: '1px solid #fecaca',
              borderRadius: 'var(--radius-sm)', padding: '14px 16px',
              fontSize: 13, color: '#dc2626', fontWeight: 500,
              marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8,
            }}>
              ⚠ {apiError}
            </div>
          )}

          <div style={styles.formGroup}>
            <label style={styles.label}>Full Name <span style={styles.required}>*</span></label>
            <input
              style={{ ...styles.input, ...(errors.name ? { borderColor: '#dc2626' } : {}) }}
              placeholder="e.g. Rohit Sharma"
              value={fields.name}
              onChange={e => handleChange('name', e.target.value)}
              onFocus={inputFocus} onBlur={inputBlur}
            />
            {errors.name && <div style={styles.errorText}>{errors.name}</div>}
          </div>

          <div style={styles.row2}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Email Address <span style={styles.required}>*</span></label>
              <input
                type="email"
                style={{ ...styles.input, ...(errors.email ? { borderColor: '#dc2626' } : {}) }}
                placeholder="you@example.com"
                value={fields.email}
                onChange={e => handleChange('email', e.target.value)}
                onFocus={inputFocus} onBlur={inputBlur}
              />
              {errors.email && <div style={styles.errorText}>{errors.email}</div>}
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Phone Number <span style={styles.required}>*</span></label>
              <input
                type="tel"
                style={{ ...styles.input, ...(errors.phone ? { borderColor: '#dc2626' } : {}) }}
                placeholder="98XXXXXXXX"
                value={fields.phone}
                onChange={e => handleChange('phone', e.target.value)}
                onFocus={inputFocus} onBlur={inputBlur}
                maxLength={10}
              />
              {errors.phone && <div style={styles.errorText}>{errors.phone}</div>}
            </div>
          </div>

          <div style={styles.row2}>
            <div style={styles.formGroup}>
              <label style={styles.label}>Date</label>
              <input
                style={{ ...styles.input, background: 'var(--bg-subtle)', cursor: 'not-allowed', color: 'var(--ink-muted)' }}
                value={slot.displayDate}
                readOnly
              />
            </div>
            <div style={styles.formGroup}>
              <label style={styles.label}>Time Slot</label>
              <input
                style={{ ...styles.input, background: 'var(--bg-subtle)', cursor: 'not-allowed', color: 'var(--ink-muted)' }}
                value={slot.time}
                readOnly
              />
            </div>
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Notes / Questions <span style={{ color: 'var(--ink-faint)', fontWeight: 400 }}>(optional)</span></label>
            <textarea
              style={styles.textarea}
              placeholder="What would you like to discuss? Any specific topics or goals for this session…"
              value={fields.notes}
              onChange={e => handleChange('notes', e.target.value)}
              onFocus={inputFocus} onBlur={inputBlur}
            />
          </div>

          <button
            type="submit"
            style={{ ...styles.submitBtn, opacity: loading ? 0.8 : 1 }}
            disabled={loading}
            onMouseEnter={e => { if (!loading) e.target.style.background = 'var(--accent-hover)'; }}
            onMouseLeave={e => e.target.style.background = 'var(--accent)'}
          >
            {loading ? (
              <><span style={styles.spinner} />Confirming Booking…</>
            ) : 'Confirm Booking →'}
          </button>
        </form>

        {/* Summary Card */}
        <div style={styles.summaryCard}>
          <div style={styles.summaryTitle}>Booking Summary</div>
          <div style={{ ...styles.summaryAvatar, background: expert.color }}>{expert.initials}</div>
          <div style={styles.summaryName}>{expert.name}</div>
          <div style={styles.summaryCategory}>{expert.category} · {expert.experience}yrs exp</div>

          <div style={styles.slotBadge}>
            <span>📅</span>
            {slot.displayDate} · {slot.time}
          </div>

          <div style={styles.summaryDivider} />

          <div style={styles.summaryRow}>
            <span style={styles.summaryLabel}>Session fee</span>
            <span style={styles.summaryValue}>₹{expert.hourlyRate * 83}</span>
          </div>
          <div style={styles.summaryRow}>
            <span style={styles.summaryLabel}>Duration</span>
            <span style={styles.summaryValue}>60 minutes</span>
          </div>
          <div style={styles.summaryRow}>
            <span style={styles.summaryLabel}>Format</span>
            <span style={styles.summaryValue}>Video call</span>
          </div>

          <div style={styles.summaryDivider} />

          <div style={{ fontSize: 12, color: 'var(--ink-faint)', lineHeight: 1.6 }}>
            🔒 Secure booking · No payment required upfront. You'll receive a confirmation with meeting link.
          </div>
        </div>
      </div>
    </div>
  );
}
