import mongoose from 'mongoose';

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },

    resumeUrl: {
      type: String,
      required: true
    },

    originalFileName: {
      type: String,
      required: true
    },

    atsScore: {
      type: Number,
      default: 0
    },

    skills: {
      type: [String],
      default: []
    },

    missingSkills: {
      type: [String],
      default: []
    },

    suggestions: {
      type: [String],
      default: []
    },

    summary: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
);

const Resume = mongoose.model('Resume', resumeSchema);

export default Resume;