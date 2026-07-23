import { ApiError } from '../middlewares/errorMiddleware.js';
import { HTTP_STATUS, ERROR_MESSAGES } from '../constants/index.js';
import * as notesRepository from '../repositories/notes.repository.js';

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

export const createNote = (owner, { title, content }) => notesRepository.createNote({ owner, title, content });

export const listNotes = async (owner, { page, limit }) => {
  const parsedPage = Math.max(Number(page) || DEFAULT_PAGE, 1);
  const parsedLimit = Math.min(Math.max(Number(limit) || DEFAULT_LIMIT, 1), MAX_LIMIT);

  const { notes, totalItems } = await notesRepository.findNotesByOwner(owner, {
    page: parsedPage,
    limit: parsedLimit,
  });

  return {
    notes,
    meta: {
      currentPage: parsedPage,
      totalPages: Math.max(Math.ceil(totalItems / parsedLimit), 1),
      totalItems,
    },
  };
};

// NOTE_NOT_FOUND is deliberately used for both "doesn't exist" and
// "belongs to someone else" cases below, so a caller can't use response
// differences to enumerate other users' note IDs.

export const getNoteById = async (owner, id) => {
  const note = await notesRepository.findNoteByIdAndOwner(id, owner);
  if (!note) throw new ApiError(HTTP_STATUS.NOT_FOUND, ERROR_MESSAGES.NOTE_NOT_FOUND);
  return note;
};

export const updateNote = async (owner, id, updates) => {
  const note = await notesRepository.updateNoteByIdAndOwner(id, owner, updates);
  if (!note) throw new ApiError(HTTP_STATUS.NOT_FOUND, ERROR_MESSAGES.NOTE_NOT_FOUND);
  return note;
};

export const deleteNote = async (owner, id) => {
  const note = await notesRepository.deleteNoteByIdAndOwner(id, owner);
  if (!note) throw new ApiError(HTTP_STATUS.NOT_FOUND, ERROR_MESSAGES.NOTE_NOT_FOUND);
  return note;
};
