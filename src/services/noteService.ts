import { category_type, priority_level } from "../../generated/prisma/enums.js";
import * as noteRepo from "../repositories/noteRepository.js"

export const getNotes = async () => {
  return noteRepo.findAllNotes();
};

export const getNote = async (id: number) => {
  return noteRepo.getNote(id);
};

export const createNote = async ( title: string,
  priority: string,
  category: string,
  description: string) => {

  return noteRepo.createNote(title, priority as priority_level, category as category_type, description);
};

export const updateNote = async (id: number, title: string) => {
  return noteRepo.updateNote(id, title);
};

export const deleteNote = async (id: number) => {
  return noteRepo.deleteNote(id);
};
