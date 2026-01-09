import Result from '../models/Result.js';

export const getResults = async (req, res) => {
  try {
    const { year } = req.query;
    const filter = {};
    if (year) filter.year = year;
    const results = await Result.find(filter).populate('winner matchId');
    res.json(results);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch results' });
  }
};

export const publishResult = async (req, res) => {
  try {
    const result = await Result.findByIdAndUpdate(req.params.id, { published: true }, { new: true });
    res.json(result);
  } catch (err) {
    res.status(400).json({ message: 'Failed to publish result' });
  }
};
