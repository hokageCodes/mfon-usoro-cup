import mongoose from 'mongoose';

const resultSchema = new mongoose.Schema({
  matchId: { type: mongoose.Schema.Types.ObjectId, ref: 'Match', required: true },
  winner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  published: { type: Boolean, default: false },
  year: { type: Number, required: true },
}, { timestamps: true });

export default mongoose.model('Result', resultSchema);
