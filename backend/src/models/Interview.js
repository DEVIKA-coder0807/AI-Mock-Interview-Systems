import mongoose from 'mongoose';

const interviewSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    role: { type: String, required: true, trim: true },
    difficulty: { type: String, required: true, trim: true },
    questionCount: { type: Number, required: true, min: 1, default: 6 },
    questionIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Question' }],
    completedAt: { type: Date },
    status: { type: String, enum: ['generated', 'in_progress', 'completed'], default: 'generated' }
  },
  {
    timestamps: true
  }
);

const Interview = mongoose.model('Interview', interviewSchema);
export default Interview;
