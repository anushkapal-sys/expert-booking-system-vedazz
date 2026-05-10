require('dotenv').config();
const mongoose = require('mongoose');
const Expert = require('../src/models/Expert');
const connectDB = require('../config/db');
const { addDays, format } = require('date-fns');

const generateSlots = () => {
  const slots = [];
  const times = ['09:00', '10:00', '11:00', '14:00', '15:00', '16:00', '17:00'];
  for (let d = 1; d <= 5; d++) {
    const date = format(addDays(new Date(), d), 'yyyy-MM-dd');
    times.forEach(time => slots.push({ date, time, isBooked: false }));
  }
  return slots;
};

const EXPERTS = [
  { name: 'Dr. Priya Sharma', category: 'Data Science', experience: 12, rating: 4.9, reviewCount: 248, bio: 'Former Google ML Engineer. Specialises in deep learning, NLP, and scalable ML systems.', expertise: ['Machine Learning', 'Python', 'TensorFlow', 'NLP'], hourlyRate: 120, initials: 'PS', color: '#e85d2f' },
  { name: 'Arjun Mehta', category: 'Web Development', experience: 8, rating: 4.8, reviewCount: 183, bio: 'Full-stack architect with expertise in React, Node.js, and cloud infrastructure.', expertise: ['React', 'Node.js', 'AWS', 'System Design'], hourlyRate: 95, initials: 'AM', color: '#1a7f6e' },
  { name: 'Kavya Reddy', category: 'Product Management', experience: 10, rating: 4.7, reviewCount: 157, bio: 'Led product at Flipkart and Swiggy. Expert in growth strategy, OKRs, and building 0-to-1 products.', expertise: ['Product Strategy', 'Roadmapping', 'A/B Testing', 'Analytics'], hourlyRate: 110, initials: 'KR', color: '#c4912a' },
  { name: 'Rahul Bose', category: 'UI/UX Design', experience: 6, rating: 4.9, reviewCount: 204, bio: 'Design lead at Razorpay. Passionate about accessible, delightful interfaces. Trained at NID Ahmedabad.', expertise: ['Figma', 'Design Systems', 'User Research', 'Prototyping'], hourlyRate: 85, initials: 'RB', color: '#7c3aed' },
  { name: 'Meera Iyer', category: 'Data Science', experience: 7, rating: 4.6, reviewCount: 132, bio: 'Data scientist at Microsoft. Expert in statistical modelling and A/B testing.', expertise: ['Statistics', 'R', 'Power BI', 'SQL'], hourlyRate: 90, initials: 'MI', color: '#db2777' },
  { name: 'Suresh Patel', category: 'Career Coaching', experience: 15, rating: 4.8, reviewCount: 319, bio: 'Executive coach with 15 years experience. Helped 1000+ professionals land roles at FAANG.', expertise: ['Resume Review', 'Interview Prep', 'LinkedIn Optimisation', 'Negotiation'], hourlyRate: 75, initials: 'SP', color: '#0284c7' },
  { name: 'Nisha Kapoor', category: 'Web Development', experience: 5, rating: 4.7, reviewCount: 98, bio: 'Frontend specialist and open-source contributor. Loves building performant, accessible web experiences.', expertise: ['Vue.js', 'TypeScript', 'CSS Animation', 'Web Performance'], hourlyRate: 70, initials: 'NK', color: '#059669' },
  { name: 'Vikram Singh', category: 'Product Management', experience: 9, rating: 4.5, reviewCount: 143, bio: 'Senior PM at Amazon. Expert in marketplace dynamics, pricing strategy and customer obsession frameworks.', expertise: ['B2C Products', 'Pricing', 'Market Research', 'Agile'], hourlyRate: 100, initials: 'VS', color: '#d97706' },
];

const seed = async () => {
  await connectDB();
  await Expert.deleteMany({});
  const experts = EXPERTS.map(e => ({ ...e, slots: generateSlots() }));
  await Expert.insertMany(experts);
  console.log(`✅ Seeded ${experts.length} experts`);
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
