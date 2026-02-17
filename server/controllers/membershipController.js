import Membership from '../models/Membership.js';
import User from '../models/User.js';
import { generateMembershipNumber, calculateExpiryDate, isValidDuration } from '../utils/helpers.js';

export const getAllMemberships = async (req, res) => {
  try {
    const memberships = await Membership.find()
      .populate('vendorId', 'name email phone')
      .sort({ createdAt: -1 });
    
    res.json({ memberships });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMembershipById = async (req, res) => {
  try {
    const membership = await Membership.findById(req.params.id)
      .populate('vendorId', 'name email phone');
    
    if (!membership) {
      return res.status(404).json({ message: 'Membership not found' });
    }

    res.json({ membership });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createMembership = async (req, res) => {
  try {
    const { vendorId, duration } = req.body;

    if (!vendorId || !duration) {
      return res.status(400).json({ message: 'Vendor ID and duration are required' });
    }

    if (!isValidDuration(duration)) {
      return res.status(400).json({ message: 'Invalid duration' });
    }

    const vendor = await User.findById(vendorId);
    if (!vendor || vendor.role !== 'vendor') {
      return res.status(404).json({ message: 'Vendor not found' });
    }

    const existingMembership = await Membership.findOne({
      vendorId,
      status: 'active',
    });

    if (existingMembership) {
      return res.status(409).json({ message: 'Vendor already has an active membership' });
    }

    const membership = new Membership({
      membershipNumber: generateMembershipNumber(),
      vendorId,
      duration,
      expiryDate: calculateExpiryDate(duration),
    });

    await membership.save();

    res.status(201).json({
      message: 'Membership created successfully',
      membership,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateMembership = async (req, res) => {
  try {
    const { duration } = req.body;

    if (duration && !isValidDuration(duration)) {
      return res.status(400).json({ message: 'Invalid duration' });
    }

    const updates = { duration, expiryDate: calculateExpiryDate(duration) };

    const membership = await Membership.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    ).populate('vendorId', 'name email');

    if (!membership) {
      return res.status(404).json({ message: 'Membership not found' });
    }

    res.json({
      message: 'Membership updated successfully',
      membership,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const extendMembership = async (req, res) => {
  try {
    const { duration } = req.body;

    if (!duration || !isValidDuration(duration)) {
      return res.status(400).json({ message: 'Valid duration is required' });
    }

    const membership = await Membership.findById(req.params.id);
    if (!membership) {
      return res.status(404).json({ message: 'Membership not found' });
    }

    membership.duration = duration;
    membership.expiryDate = calculateExpiryDate(duration);
    membership.status = 'active';

    await membership.save();

    res.json({
      message: 'Membership extended successfully',
      membership,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const cancelMembership = async (req, res) => {
  try {
    const membership = await Membership.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );

    if (!membership) {
      return res.status(404).json({ message: 'Membership not found' });
    }

    res.json({
      message: 'Membership cancelled successfully',
      membership,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
