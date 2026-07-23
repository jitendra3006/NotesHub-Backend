import { catchAsync } from '../utils/catchAsync.js';
import { successResponse } from '../utils/responseFormatter.js';
import { HTTP_STATUS } from '../constants/index.js';
import * as notesService from '../services/notes.service.js';

export const createNote = catchAsync(async (req, res) => {
  const note = await notesService.createNote(req.user.id, req.body);
  return successResponse(res, HTTP_STATUS.CREATED, 'Note created successfully', { note });
});

export const listNotes = catchAsync(async (req, res) => {
  const { notes, meta } = await notesService.listNotes(req.user.id, req.query);
  return successResponse(res, HTTP_STATUS.OK, 'Notes retrieved successfully', { notes }, meta);
});

export const getNote = catchAsync(async (req, res) => {
  const note = await notesService.getNoteById(req.user.id, req.params.id);
  return successResponse(res, HTTP_STATUS.OK, 'Note retrieved successfully', { note });
});

export const updateNote = catchAsync(async (req, res) => {
  const note = await notesService.updateNote(req.user.id, req.params.id, req.body);
  return successResponse(res, HTTP_STATUS.OK, 'Note updated successfully', { note });
});

export const deleteNote = catchAsync(async (req, res) => {
  await notesService.deleteNote(req.user.id, req.params.id);
  return successResponse(res, HTTP_STATUS.OK, 'Note deleted successfully');
});
