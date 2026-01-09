import Registration from '../models/Registration.js';

export const createRegistration = async (req, res) => {
  try {
    const reg = await Registration.create(req.body);
    res.status(201).json(reg);
  } catch (err) {
    res.status(400).json({ message: 'Registration failed', error: err.message });
  }
};

export const getAllRegistrations = async (req, res) => {
  try {
    const { state, gender, year } = req.query;
    const filter = {};
    if (state) filter.state = state;
    if (gender) filter.gender = gender;
    if (year) filter.year = year;
    const regs = await Registration.find(filter);
    res.json(regs);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch registrations' });
  }
};

export const approveRegistration = async (req, res) => {
  try {
    const reg = await Registration.findByIdAndUpdate(req.params.id, { status: 'approved' }, { new: true });
    res.json(reg);
  } catch (err) {
    res.status(400).json({ message: 'Approval failed' });
  }
};

export const rejectRegistration = async (req, res) => {
  try {
    const reg = await Registration.findByIdAndUpdate(req.params.id, { status: 'rejected' }, { new: true });
    res.json(reg);
  } catch (err) {
    res.status(400).json({ message: 'Rejection failed' });
  }
};
