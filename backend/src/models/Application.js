import mongoose from "mongoose";


const applicationSchema = new mongoose.Schema({
   userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  company: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['Applied', 'Got Reverts', 'Interviewing', 'Offer', 'Rejected'],
    default: 'Applied',
  },
  dateApplied: {
    type: Date,
    default: Date.now,
  },
  notes: {
    type: String,
  },
  timeline: [
    {
      event: String,
      date: { type: Date, default: Date.now },
    }
  ],
}, { timestamps: true });

export default mongoose.model('Application', applicationSchema);

