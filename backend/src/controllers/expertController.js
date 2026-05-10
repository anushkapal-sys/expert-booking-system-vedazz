const Expert = require('../models/Expert');

// GET /api/experts — paginated, searchable, filterable
const getExperts = async (req, res) => {
  try {
    const { page = 1, limit = 6, search = '', category = '' } = req.query;
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(20, Math.max(1, parseInt(limit)));

    const filter = {};

    if (search.trim()) {
      filter.$or = [
        { name: { $regex: search.trim(), $options: 'i' } },
        { bio: { $regex: search.trim(), $options: 'i' } },
      ];
    }

    if (category.trim() && category !== 'All') {
      filter.category = category.trim();
    }

    const [experts, total] = await Promise.all([
      Expert.find(filter)
        .select('-slots')   // don't send all slots in list view
        .sort({ rating: -1, reviewCount: -1 })
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum)
        .lean(),
      Expert.countDocuments(filter),
    ]);

    res.json({
      success: true,
      data: experts,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
    });
  } catch (err) {
    console.error('[getExperts]', err);
    res.status(500).json({ success: false, message: 'Failed to fetch experts' });
  }
};

// GET /api/experts/:id
const getExpertById = async (req, res) => {
  try {
    const expert = await Expert.findById(req.params.id).lean();
    if (!expert) {
      return res.status(404).json({ success: false, message: 'Expert not found' });
    }
    res.json({ success: true, data: expert });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid expert ID' });
    }
    console.error('[getExpertById]', err);
    res.status(500).json({ success: false, message: 'Failed to fetch expert details' });
  }
};

module.exports = { getExperts, getExpertById };
