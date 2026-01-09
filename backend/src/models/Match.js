import mongoose from 'mongoose';

const matchSchema = new mongoose.Schema({
  players: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }],
  round: { type: String, required: true }, // e.g., 'Quarterfinal', 'Semifinal', 'Final', etc.
  scheduledAt: { type: Date, required: true },
  scores: [{
    player: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    points: [Number] // Array of set scores, e.g., [11, 8, 11]
  }],
  status: { type: String, enum: ['scheduled', 'in-progress', 'completed'], default: 'scheduled' },
  winner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  year: { type: Number, required: true },
}, { timestamps: true });

export default mongoose.model('Match', matchSchema);
