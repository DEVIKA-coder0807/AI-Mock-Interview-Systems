import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema(
  {
    interviewId: { type: mongoose.Schema.Types.ObjectId, ref: 'Interview', required: true, index: true },
    questionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true, index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    userAnswer: { type: String, required: true },
    answerType: { type: String, enum: ['text', 'voice'], required: true },
    feedbackId: { type: mongoose.Schema.Types.ObjectId, ref: 'Feedback' }
  },
  {
    timestamps: true
  }
);

const Answer = mongoose.model('Answer', answerSchema);
export default Answer;
