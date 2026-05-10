import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

const SocketContext = createContext(null);

// Mock real-time system using BroadcastChannel + localStorage events
export function SocketProvider({ children }) {
  const channelRef = useRef(null);
  const [bookedSlots, setBookedSlots] = useState(() => {
    try { return JSON.parse(localStorage.getItem('realtime_booked') || '{}'); } catch { return {}; }
  });

  useEffect(() => {
    const channel = new BroadcastChannel('expert_booking');
    channelRef.current = channel;

    channel.onmessage = (event) => {
      if (event.data.type === 'SLOT_BOOKED') {
        const { expertId, slotId } = event.data;
        setBookedSlots(prev => {
          const next = { ...prev, [expertId]: [...(prev[expertId] || []), slotId] };
          localStorage.setItem('realtime_booked', JSON.stringify(next));
          return next;
        });
      }
    };

    // Sync on storage change (cross-tab)
    const handleStorage = () => {
      try {
        const data = JSON.parse(localStorage.getItem('realtime_booked') || '{}');
        setBookedSlots(data);
      } catch {}
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      channel.close();
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const emitSlotBooked = (expertId, slotId) => {
    setBookedSlots(prev => {
      const next = { ...prev, [expertId]: [...(prev[expertId] || []), slotId] };
      localStorage.setItem('realtime_booked', JSON.stringify(next));
      return next;
    });
    channelRef.current?.postMessage({ type: 'SLOT_BOOKED', expertId, slotId });
  };

  const isSlotBooked = (expertId, slotId) => {
    return (bookedSlots[expertId] || []).includes(slotId);
  };

  return (
    <SocketContext.Provider value={{ bookedSlots, emitSlotBooked, isSlotBooked }}>
      {children}
    </SocketContext.Provider>
  );
}

export const useSocket = () => useContext(SocketContext);
