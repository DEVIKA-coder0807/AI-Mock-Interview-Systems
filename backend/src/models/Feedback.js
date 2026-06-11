import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema(
  {
    answerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Answer', required: true, index: true },
    score: { type: Number, required: true, min: 0, max: 100 },
    technicalKnowledge: { type: Number, required: true, min: 0, max: 100 },
    communicationClarity: { type: Number, required: true, min: 0, max: 100 },
    confidenceScore: { type: Number, required: true, min: 0, max: 100, default: 70 },
    strengths: [{ type: String }],
    weaknesses: [{ type: String }],
    improvementSuggestions: [{ type: String }],
    confidenceLevel: { type: String, enum: ['High', 'Medium', 'Low'], required: true, default: 'Medium' }
  },
  {
    timestamps: true
  }
);

feedbackSchema.virtual('technicalScore').get(function getTechnicalScore() {
  return this.technicalKnowledge;
});

feedbackSchema.virtual('communicationScore').get(function getCommunicationScore() {
  return this.communicationClarity;
});

feedbackSchema.virtual('suggestions').get(function getSuggestions() {
  return this.improvementSuggestions;
});

feedbackSchema.set('toJSON', { virtuals: true });
feedbackSchema.set('toObject', { virtuals: true });

const Feedback = mongoose.model('Feedback', feedbackSchema);
export default Feedback;
