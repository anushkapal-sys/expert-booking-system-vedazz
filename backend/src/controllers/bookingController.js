const Booking = require('../models/Booking');
const Expert = require('../models/Expert');

// POST /api/bookings — create booking + prevent double booking
const createBooking = async (req, res) => {
  const { expertId, name, email, phone, date, timeSlot, notes } = req.body;

  try {
    // 1. Verify expert exists and slot is available — ATOMIC check + mark
    //    findOneAndUpdate with the slot NOT booked ensures atomic operation (race condition safe)
    const updatedExpert = await Expert.findOneAndUpdate(
      {
        _id: expertId,
        'slots.date': date,
        'slots.time': timeSlot,
        'slots.isBooked': false,      // Only match if slot is free
      },
      { $set: { 'slots.$.isBooked': true } },
      { new: true }
    );

    if (!updatedExpert) {
      // Could be: expert doesn't exist, slot doesn't exist, or already booked
      const expert = await Expert.findById(expertId).lean();
      if (!expert) {
        return res.status(404).json({ success: false, message: 'Expert not found' });
      }
      return res.status(409).json({
        success: false,
        message: 'This time slot has already been booked. Please select a different slot.',
      });
    }

    // 2. Create booking document (unique index provides second safety net)
    const booking = await Booking.create({
      expertId,
      expertName: updatedExpert.name,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      date,
      timeSlot,
      notes: notes?.trim() || '',
    });

    // 3. Emit real-time update via socket (attached to req by server.js)
    if (req.io) {
      req.io.emit('slot_booked', {
        expertId,
        date,
        timeSlot,
        bookingId: booking._id,
      });
    }

    res.status(201).json({ success: true, data: booking });
  } catch (err) {
    // Duplicate key error from MongoDB unique index (last defence against race conditions)
    if (err.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'This time slot has already been booked. Please select a different slot.',
      });
    }
    console.error('[createBooking]', err);
    res.status(500).json({ success: false, message: 'Failed to create booking. Please try again.' });
  }
};

// GET /api/bookings?email= — fetch bookings by email
const getBookingsByEmail = async (req, res) => {
  try {
    const { email } = req.query;
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ success: false, message: 'A valid email address is required' });
    }

    const bookings = await Booking.find({ email: email.toLowerCase().trim() })
      .sort({ createdAt: -1 })
      .lean();

    res.json({ success: true, data: bookings, total: bookings.length });
  } catch (err) {
    console.error('[getBookingsByEmail]', err);
    res.status(500).json({ success: false, message: 'Failed to fetch bookings' });
  }
};

// PATCH /api/bookings/:id/status — update booking status
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const allowed = ['Pending', 'Confirmed', 'Completed'];

    if (!status || !allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Status must be one of: ${allowed.join(', ')}`,
      });
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Emit status change event
    if (req.io) {
      req.io.emit('booking_status_updated', {
        bookingId: booking._id,
        status: booking.status,
        email: booking.email,
      });
    }

    res.json({ success: true, data: booking });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid booking ID' });
    }
    console.error('[updateBookingStatus]', err);
    res.status(500).json({ success: false, message: 'Failed to update booking status' });
  }
};

module.exports = { createBooking, getBookingsByEmail, updateBookingStatus };
