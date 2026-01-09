
import Match from '../models/Match.js';
import User from '../models/User.js';

export const createMatch = async (req, res) => {
  try {
    const match = await Match.create(req.body);
    res.status(201).json(match);
  } catch (err) {
    res.status(400).json({ message: 'Match creation failed', error: err.message });
  }
};

export const assignPlayers = async (req, res) => {
  try {
    const { players } = req.body;
    const match = await Match.findByIdAndUpdate(req.params.id, { players }, { new: true });
    res.json(match);
  } catch (err) {
    res.status(400).json({ message: 'Player assignment failed' });
  }
};


// Table tennis: best of 5 sets (first to 3), each set to 11 points, must win by 2
export const updateScores = async function (req, res, next) {
  try {
    const { scores } = req.body; // [{ player, points: [11, 8, 11] }, ...]
    if (!Array.isArray(scores) || scores.length !== 2) {
      return res.status(400).json({ message: 'Scores must be provided for both players' });
    }

    // Validate each set
    const sets = scores[0].points.length;
    if (sets < 1 || sets > 5) {
      return res.status(400).json({ message: 'Invalid number of sets (1-5 allowed)' });
    }

    // Count sets won
    let setsWon = [0, 0];
    for (let i = 0; i < sets; i++) {
      const p1 = scores[0].points[i];
      const p2 = scores[1].points[i];
      if (typeof p1 !== 'number' || typeof p2 !== 'number') {
        return res.status(400).json({ message: 'All set scores must be numbers' });
      }
      // Must win by 2, at least 11
      if ((p1 >= 11 || p2 >= 11) && Math.abs(p1 - p2) >= 2) {
        if (p1 > p2) setsWon[0]++;
        else setsWon[1]++;
      }
    }

    let winner = null;
    if (setsWon[0] === 3) winner = scores[0].player;
    if (setsWon[1] === 3) winner = scores[1].player;

    const match = await Match.findByIdAndUpdate(
      req.params.id,
      { scores, winner: winner || undefined, status: winner ? 'completed' : 'in-progress' },
      { new: true }
    ).populate('players winner');
    res.json(match);
  } catch (err) {
    res.status(400).json({ message: 'Score update failed', error: err.message });
  }
};


export const markComplete = async (req, res) => {
  try {
    const { winner } = req.body;
    const match = await Match.findByIdAndUpdate(req.params.id, { status: 'completed', winner }, { new: true });
    res.json(match);
  } catch (err) {
    res.status(400).json({ message: 'Failed to mark match complete' });
  }
};

export const getMatches = async (req, res) => {
  try {
    const { year } = req.query;
    const filter = {};
    if (year) filter.year = year;
    const matches = await Match.find(filter).populate('players winner');
    res.json(matches);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch matches' });
  }
};
