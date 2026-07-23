import { Note } from '../models/Note.js';

/**
 * Data-access layer for Notes. Every query is scoped by owner so a user
 * can never read/modify another user's notes at the data layer.
 */

export const createNote = ({ owner, title, content }) => Note.create({ owner, title, content });

export const findNotesByOwner = async (owner, { page, limit }) => {
  const skip = (page - 1) * limit;

  const [notes, totalItems] = await Promise.all([
    Note.find({ owner }).sort({ createdAt: -1 }).skip(skip).limit(limit),
    Note.countDocuments({ owner }),
  ]);

  return { notes, totalItems };
};

export const findNoteByIdAndOwner = (id, owner) => Note.findOne({ _id: id, owner });

export const updateNoteByIdAndOwner = (id, owner, updates) =>
  Note.findOneAndUpdate({ _id: id, owner }, updates, { new: true, runValidators: true });

export const deleteNoteByIdAndOwner = (id, owner) => Note.findOneAndDelete({ _id: id, owner });
