const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const Lead = require('../models/Lead');
const { protect, admin } = require('../middleware/auth');

// @route   GET /api/leads/stats/dashboard
// @desc    Get dashboard statistics
// @access  Private
router.get('/stats/dashboard', protect, async (req, res) => {
  try {
    const query = req.user.role === 'admin' ? {} : { assignedTo: req.user._id };
    
    const totalLeads = await Lead.countDocuments(query);
    const newLeads = await Lead.countDocuments({ ...query, status: 'New' });
    const contactedLeads = await Lead.countDocuments({ ...query, status: 'Contacted' });
    const qualifiedLeads = await Lead.countDocuments({ ...query, status: 'Qualified' });
    const convertedLeads = await Lead.countDocuments({ ...query, status: 'Converted' });
    const lostLeads = await Lead.countDocuments({ ...query, status: 'Lost' });

    res.json({
      totalLeads,
      newLeads,
      contactedLeads,
      qualifiedLeads,
      convertedLeads,
      lostLeads
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/leads
// @desc    Get leads (all for admin, own for user)
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const query = req.user.role === 'admin' ? {} : { assignedTo: req.user._id };
    const leads = await Lead.find(query)
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 });
    
    res.json(leads);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   GET /api/leads/:id
// @desc    Get single lead
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id).populate('assignedTo', 'name email');
    
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    // Check authorization
    if (req.user.role !== 'admin' && lead.assignedTo._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view this lead' });
    }

    res.json(lead);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   POST /api/leads
// @desc    Create new lead (Admin only)
// @access  Admin
router.post('/', [
  protect,
  admin,
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').notEmpty().withMessage('Phone is required'),
  body('source').notEmpty().withMessage('Source is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, phone, source, message, assignedTo } = req.body;

    const lead = await Lead.create({
      name,
      email,
      phone,
      source,
      message,
      assignedTo: assignedTo || req.user._id
    });

    const populatedLead = await Lead.findById(lead._id).populate('assignedTo', 'name email');
    res.status(201).json(populatedLead);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   PUT /api/leads/:id
// @desc    Update lead (Admin only)
// @access  Admin
router.put('/:id', protect, admin, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    const { name, email, phone, source, message, status, assignedTo } = req.body;

    lead.name = name || lead.name;
    lead.email = email || lead.email;
    lead.phone = phone || lead.phone;
    lead.source = source || lead.source;
    lead.message = message || lead.message;
    lead.status = status || lead.status;
    
    // Admin can reassign leads
    if (assignedTo) {
      lead.assignedTo = assignedTo;
    }

    const updatedLead = await lead.save();
    const populatedLead = await Lead.findById(updatedLead._id).populate('assignedTo', 'name email');

    res.json(populatedLead);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// @route   DELETE /api/leads/:id
// @desc    Delete lead
// @access  Admin only
router.delete('/:id', protect, admin, async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    await lead.deleteOne();
    res.json({ message: 'Lead removed' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
