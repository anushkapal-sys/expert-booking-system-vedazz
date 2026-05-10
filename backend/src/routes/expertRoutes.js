const express = require('express');
const router = express.Router();
const { body, query, param, validationResult } = require('express-validator');
const { getExperts, getExpertById } = require('../controllers/expertController');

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

// GET /api/experts
router.get('/',
  [
    query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
    query('limit').optional().isInt({ min: 1, max: 20 }).withMessage('Limit must be between 1 and 20'),
    query('category').optional().trim(),
    query('search').optional().trim(),
  ],
  handleValidation,
  getExperts
);

// GET /api/experts/:id
router.get('/:id',
  [param('id').isMongoId().withMessage('Invalid expert ID')],
  handleValidation,
  getExpertById
);

module.exports = router;
