import type { Request, Response } from "express";
// import * as noteService from "../services/noteService.js";
import * as noteRepo from "../repositories/noteRepository.js"

// controller

// POST http://localhost:3000/api/notes
export const createNote = async (req: Request, res: Response) => {
  // const parsed = createNoteschema.safeParse(req.body);

  // if (!parsed.success) {
  //   return res.status(400).json({ errors: parsed.error.flatten() });
  // }

  const { title, priority, category, description } = req.body;

  const note = await noteRepo.createNote(title, priority as priority_level, category as category_type, description);

  res.status(201).json(note);
};

// GET http://localhost:3000/api/notes
export const getNotes = async (req: Request, res: Response) => {
  const notes = await noteRepo.findAllNotes();
  res.json(notes);
};

// GET http://localhost:3000/api/notes/:id
export const getNote = async (req: Request, res: Response) => {
  const id = req.params.id;
  if (!id || isNaN(Number(id))) {
    return res
      .status(400)
      .json({ message: "Invalid or missing 'id' parameter" });
  }

  const note = await noteRepo.getNote(Number(id));
  res.json(note);
};

// PUT http://localhost:3000/api/notes/:id
export const updateNote = async (req: Request, res: Response) => {
  const id = req.params.id;
  if (!id || isNaN(Number(id))) {
    return res
      .status(400)
      .json({ message: "Invalid or missing 'id' parameter" });
  }

  const title = req.body.title;
  if (!title || typeof title !== "string") {
    return res
      .status(400)
      .json({ message: "Invalid or missing 'title' in request body" });
  }

  const notes = await noteRepo.updateNote(Number(id), title);
  res.json(notes);
};

// DELETE http://localhost:3000/api/notes/:id
export const deleteNote = async (req: Request, res: Response) => {
  const id = req.params.id;
  if (!id || isNaN(Number(id))) {
    return res
      .status(400)
      .json({ message: "Invalid or missing 'id' parameter" });
  }

  const notes = await noteRepo.deleteNote(Number(id));
  res.json(notes);
};
