import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema(
  {
    interviewId: { type: mongoose.Schema.Types.ObjectId, ref: 'Interview', required: true, index: true },
    prompt: { type: String, required: true },
    topic: { type: String, required: true },
    questionType: {
      type: String,
      enum: ['HR', 'Technical', 'Behavioral', 'technical', 'behavioral', 'hr'],
      required: true,
      default: 'Technical'
    },
    difficulty: { type: String, required: true, trim: true, default: 'Medium' },
    role: { type: String, required: true, trim: true, default: 'General' }
  },
  {
    timestamps: true
  }
);

questionSchema.virtual('question').get(function getQuestion() {
  return this.prompt;
});

questionSchema.virtual('type').get(function getType() {
  return this.questionType;
});

questionSchema.set('toJSON', { virtuals: true });
questionSchema.set('toObject', { virtuals: true });

const Question = mongoose.model('Question', questionSchema);
export default Question;
