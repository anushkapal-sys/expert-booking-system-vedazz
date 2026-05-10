const express = require('express');
const router = express.Router();
const { body, query, param, validationResult } = require('express-validator');
const { createBooking, getBookingsByEmail, updateBookingStatus } = require('../controllers/bookingController');

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map(e => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

// POST /api/bookings
router.post('/',
  [
    body('expertId').isMongoId().withMessage('Invalid expert ID'),
    body('name').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
    body('email').trim().isEmail().normalizeEmail().withMessage('Enter a valid email address'),
    body('phone')
      .trim()
      .matches(/^[6-9]\d{9}$/)
      .withMessage('Enter a valid 10-digit Indian mobile number'),
    body('date')
      .matches(/^\d{4}-\d{2}-\d{2}$/)
      .withMessage('Date must be in YYYY-MM-DD format'),
    body('timeSlot')
      .matches(/^\d{2}:\d{2}$/)
      .withMessage('Time slot must be in HH:MM format'),
    body('notes')
      .optional()
      .trim()
      .isLength({ max: 500 })
      .withMessage('Notes cannot exceed 500 characters'),
  ],
  handleValidation,
  createBooking
);

// GET /api/bookings?email=
router.get('/',
  [query('email').trim().isEmail().withMessage('A valid email is required')],
  handleValidation,
  getBookingsByEmail
);

// PATCH /api/bookings/:id/status
router.patch('/:id/status',
  [
    param('id').isMongoId().withMessage('Invalid booking ID'),
    body('status')
      .isIn(['Pending', 'Confirmed', 'Completed'])
      .withMessage('Status must be one of: Pending, Confirmed, Completed'),
  ],
  handleValidation,
  updateBookingStatus
);

module.exports = router;
