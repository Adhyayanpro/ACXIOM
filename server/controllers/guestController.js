import Guest from '../models/Guest.js';

export const getAllGuests = async (req, res) => {
  try {
    const guests = await Guest.find({ userId: req.user.userId });
    res.json({ guests });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getGuestById = async (req, res) => {
  try {
    const guest = await Guest.findById(req.params.id);
    
    if (!guest) {
      return res.status(404).json({ message: 'Guest not found' });
    }

    res.json({ guest });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createGuest = async (req, res) => {
  try {
    const { name, phone, email, notes } = req.body;

    if (!name || !phone) {
      return res.status(400).json({ message: 'Name and phone are required' });
    }

    const guest = new Guest({
      userId: req.user.userId,
      name,
      phone,
      email,
      notes,
    });

    await guest.save();

    res.status(201).json({
      message: 'Guest added successfully',
      guest,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateGuest = async (req, res) => {
  try {
    const { name, phone, email, notes } = req.body;

    const guest = await Guest.findByIdAndUpdate(
      req.params.id,
      { name, phone, email, notes },
      { new: true, runValidators: true }
    );

    if (!guest) {
      return res.status(404).json({ message: 'Guest not found' });
    }

    res.json({
      message: 'Guest updated successfully',
      guest,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteGuest = async (req, res) => {
  try {
    const guest = await Guest.findByIdAndDelete(req.params.id);

    if (!guest) {
      return res.status(404).json({ message: 'Guest not found' });
    }

    res.json({ message: 'Guest deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
