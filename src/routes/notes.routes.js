import { Router } from 'express';
import * as notesController from '../controllers/notes.controller.js';
import { protect } from '../middlewares/authMiddleware.js';
import { validate } from '../middlewares/validate.js';
import {
  createNoteSchema,
  updateNoteSchema,
  noteIdParamSchema,
  listNotesQuerySchema,
} from '../validators/notes.validator.js';

const router = Router();

// Every notes route requires a logged-in user.
router.use(protect);

router.post('/', validate(createNoteSchema), notesController.createNote);
router.get('/', validate(listNotesQuerySchema), notesController.listNotes);
router.get('/:id', validate(noteIdParamSchema), notesController.getNote);
router.patch('/:id', validate(updateNoteSchema), notesController.updateNote);
router.delete('/:id', validate(noteIdParamSchema), notesController.deleteNote);

export default router;
