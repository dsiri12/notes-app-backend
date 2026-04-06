import { category_type, priority_level } from "../../generated/prisma/enums";
import { prisma } from "../lib/prisma";
// ORM  -- Object Relational(db) Mapping

export const findAllNotes = async () => {
  const notes = prisma.note.findMany({
    orderBy: { id: "desc" },
  });

  return notes;
};

export const getNote = async (id: number) => {
  const note = prisma.note.findUnique({
    where: { id },
  });
  if (!note) {
    throw new Error(`Note not found with given id ${id}`);
  }

  return note;
};

export const createNote = async (
  title: string,
  priority: string,
  category: string,
  description: string,
) => {
  const newNote = prisma.note.create({
    data: { title, priority, category, description },
  });

  return newNote;
};

export const updateNote = async (id: number, title: string) => {
  const note = prisma.note.findUnique({
    where: { id },
  });
  if (!note) {
    throw new Error(`Note not found with given id ${id}`);
  }

  return prisma.note.update({
    where: { id },
    data: { title },
  });
};

export const deleteNote = async (id: number) => {
  const note = prisma.note.findUnique({
    where: { id },
  });
  if (!note) {
    throw new Error(`Note not found with given id ${id}`);
  }

  return prisma.note.delete({
    where: { id },
  });
};
