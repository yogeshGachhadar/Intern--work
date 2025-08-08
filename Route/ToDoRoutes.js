import { Router } from "express";
import {
  Create,
  Read,
  getSingleNote,
  updateNote,
  deleteNote,
} from "../Controller/ToDoController.js";

const router = Router();

// ✅ Create a new note
router.post("/toDo", Create);

// ✅ Get all notes
router.get("/toDo", Read);

// ✅ Get a single note by ID
router.get("/toDo/:id", getSingleNote);

// ✅ Update a note by ID
router.patch("/toDo/:id", updateNote);

// ✅ Delete a note by ID
router.delete("/toDo/:id", deleteNote);

export default router;
