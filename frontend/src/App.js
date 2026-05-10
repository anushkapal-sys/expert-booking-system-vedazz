import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SocketProvider } from './context/SocketContext';
import Navbar from './components/Navbar';
import ExpertList from './pages/ExpertList';
import ExpertDetail from './pages/ExpertDetail';
import BookingForm from './pages/BookingForm';
import MyBookings from './pages/MyBookings';
import './index.css';

function App() {
  return (
    <SocketProvider>
      <BrowserRouter>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<ExpertList />} />
              <Route path="/experts/:id" element={<ExpertDetail />} />
              <Route path="/book/:expertId" element={<BookingForm />} />
              <Route path="/bookings" element={<MyBookings />} />
            </Routes>
          </main>
          <footer style={{
            borderTop: '1px solid var(--border)',
            background: 'var(--bg-card)',
            padding: '20px 24px',
            textAlign: 'center',
            fontSize: 13,
            color: 'var(--ink-faint)',
            fontWeight: 500,
          }}>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--ink)' }}>ExpertConnect</span>
            {' '}— Real-time expert session booking system ·{' '}
            Built with React + Socket.io
          </footer>
        </div>
      </BrowserRouter>
    </SocketProvider>
  );
}

export default App;
