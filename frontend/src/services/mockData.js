import { addDays, format, setHours, setMinutes } from 'date-fns';

const today = new Date();

const generateSlots = (bookedSlots = []) => {
  const slots = [];
  const times = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
  for (let d = 0; d < 5; d++) {
    const date = format(addDays(today, d + 1), 'yyyy-MM-dd');
    times.forEach(time => {
      const id = `${date}-${time}`;
      slots.push({
        id,
        date,
        time,
        isBooked: bookedSlots.includes(id),
        displayTime: time,
        displayDate: format(addDays(today, d + 1), 'EEE, MMM d'),
      });
    });
  }
  return slots;
};

export const MOCK_EXPERTS = [
  {
    _id: 'e1',
    name: 'Dr. Priya Sharma',
    category: 'Data Science',
    experience: 12,
    rating: 4.9,
    reviewCount: 248,
    bio: 'Former Google ML Engineer. Specialises in deep learning, NLP, and scalable ML systems. Has mentored 500+ students globally.',
    avatar: null,
    initials: 'PS',
    color: '#e85d2f',
    expertise: ['Machine Learning', 'Python', 'TensorFlow', 'NLP'],
    hourlyRate: 120,
    slots: generateSlots(['2025-01-15-09:00', '2025-01-15-10:00']),
  },
  {
    _id: 'e2',
    name: 'Arjun Mehta',
    category: 'Web Development',
    experience: 8,
    rating: 4.8,
    reviewCount: 183,
    bio: 'Full-stack architect with expertise in React, Node.js, and cloud infrastructure. CTO at two successful startups.',
    avatar: null,
    initials: 'AM',
    color: '#1a7f6e',
    expertise: ['React', 'Node.js', 'AWS', 'System Design'],
    hourlyRate: 95,
    slots: generateSlots(),
  },
  {
    _id: 'e3',
    name: 'Kavya Reddy',
    category: 'Product Management',
    experience: 10,
    rating: 4.7,
    reviewCount: 157,
    bio: 'Led product at Flipkart and Swiggy. Expert in growth strategy, OKRs, and building 0-to-1 products.',
    avatar: null,
    initials: 'KR',
    color: '#c4912a',
    expertise: ['Product Strategy', 'Roadmapping', 'A/B Testing', 'Analytics'],
    hourlyRate: 110,
    slots: generateSlots(),
  },
  {
    _id: 'e4',
    name: 'Rahul Bose',
    category: 'UI/UX Design',
    experience: 6,
    rating: 4.9,
    reviewCount: 204,
    bio: 'Design lead at Razorpay. Passionate about accessible, delightful interfaces. Trained at NID Ahmedabad.',
    avatar: null,
    initials: 'RB',
    color: '#7c3aed',
    expertise: ['Figma', 'Design Systems', 'User Research', 'Prototyping'],
    hourlyRate: 85,
    slots: generateSlots(),
  },
  {
    _id: 'e5',
    name: 'Meera Iyer',
    category: 'Data Science',
    experience: 7,
    rating: 4.6,
    reviewCount: 132,
    bio: 'Data scientist at Microsoft. Expert in statistical modelling, A/B testing and business analytics for large-scale systems.',
    avatar: null,
    initials: 'MI',
    color: '#db2777',
    expertise: ['Statistics', 'R', 'Power BI', 'SQL'],
    hourlyRate: 90,
    slots: generateSlots(),
  },
  {
    _id: 'e6',
    name: 'Suresh Patel',
    category: 'Career Coaching',
    experience: 15,
    rating: 4.8,
    reviewCount: 319,
    bio: 'Executive coach with 15 years experience. Has helped 1000+ professionals land roles at FAANG and top Indian unicorns.',
    avatar: null,
    initials: 'SP',
    color: '#0284c7',
    expertise: ['Resume Review', 'Interview Prep', 'LinkedIn Optimisation', 'Negotiation'],
    hourlyRate: 75,
    slots: generateSlots(),
  },
  {
    _id: 'e7',
    name: 'Nisha Kapoor',
    category: 'Web Development',
    experience: 5,
    rating: 4.7,
    reviewCount: 98,
    bio: 'Frontend specialist and open-source contributor. Loves building performant, accessible web experiences.',
    avatar: null,
    initials: 'NK',
    color: '#059669',
    expertise: ['Vue.js', 'TypeScript', 'CSS Animation', 'Web Performance'],
    hourlyRate: 70,
    slots: generateSlots(),
  },
  {
    _id: 'e8',
    name: 'Vikram Singh',
    category: 'Product Management',
    experience: 9,
    rating: 4.5,
    reviewCount: 143,
    bio: 'Senior PM at Amazon. Expert in marketplace dynamics, pricing strategy and customer obsession frameworks.',
    avatar: null,
    initials: 'VS',
    color: '#d97706',
    expertise: ['B2C Products', 'Pricing', 'Market Research', 'Agile'],
    hourlyRate: 100,
    slots: generateSlots(),
  },
];

export const CATEGORIES = ['All', 'Data Science', 'Web Development', 'Product Management', 'UI/UX Design', 'Career Coaching'];

// Simulate API calls with local state
let bookedSlots = {};
let bookings = JSON.parse(localStorage.getItem('bookings') || '[]');

export const mockGetExperts = async ({ page = 1, limit = 6, search = '', category = 'All' } = {}) => {
  await delay(600);
  let filtered = [...MOCK_EXPERTS];
  if (search) filtered = filtered.filter(e => e.name.toLowerCase().includes(search.toLowerCase()));
  if (category && category !== 'All') filtered = filtered.filter(e => e.category === category);
  const total = filtered.length;
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);
  return { data, total, page, totalPages: Math.ceil(total / limit) };
};

export const mockGetExpertById = async (id) => {
  await delay(400);
  const expert = MOCK_EXPERTS.find(e => e._id === id);
  if (!expert) throw new Error('Expert not found');
  // Apply booked slots
  const booked = bookedSlots[id] || [];
  const slots = generateSlots(booked);
  return { ...expert, slots };
};

export const mockCreateBooking = async (data) => {
  await delay(800);
  const key = `${data.expertId}-${data.date}-${data.timeSlot}`;
  if (!bookedSlots[data.expertId]) bookedSlots[data.expertId] = [];
  if (bookedSlots[data.expertId].includes(`${data.date}-${data.timeSlot}`)) {
    throw new Error('This slot has already been booked. Please select another time.');
  }
  bookedSlots[data.expertId].push(`${data.date}-${data.timeSlot}`);
  const booking = {
    _id: `b${Date.now()}`,
    ...data,
    status: 'Pending',
    createdAt: new Date().toISOString(),
    expertName: MOCK_EXPERTS.find(e => e._id === data.expertId)?.name || 'Unknown',
  };
  bookings.push(booking);
  localStorage.setItem('bookings', JSON.stringify(bookings));
  return booking;
};

export const mockGetBookingsByEmail = async (email) => {
  await delay(500);
  bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
  return bookings.filter(b => b.email.toLowerCase() === email.toLowerCase());
};

export const delay = (ms) => new Promise(r => setTimeout(r, ms));
