import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title must be at most 200 characters'],
    },
    content: {
      type: String,
      trim: true,
      maxlength: [20000, 'Content must be at most 20000 characters'],
      default: '',
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

// Supports "list my notes, newest first" efficiently.
noteSchema.index({ owner: 1, createdAt: -1 });

export const Note = mongoose.model('Note', noteSchema);
