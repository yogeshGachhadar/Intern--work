import ToDoList from "../Model/ToDoModel.js";

//  Create a new note
export const Create = async (req, res) => {
  try {
    const { note, description } = req.body;
    if (!note || !description) {
      return res.status(400).json({ message: "Note and description are required" });
    }

    const newNote = await ToDoList.create({ note, description });
    res.status(201).json({ message: "Successfully added the note", data: newNote });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};

//  Fetch all notes
export const Read = async (req, res) => {
  try {
    const notes = await ToDoList.findAll();
    res.status(200).json({ message: "All notes successfully fetched", data: notes });
  } catch (err) {
    console.error('Error fetching notes:', err);
    res.status(500).json({ error: "Internal server error" });
  }
};

//  Fetch single note by ID
export const getSingleNote = async (req, res) => {
  try {
    const { id } = req.params;
    const note = await ToDoList.findByPk(id);

    if (!note) {
      return res.status(404).json({ message: "Note not found!" });
    }

    res.status(200).json({ message: "Single note successfully fetched", data: note });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Update a note by ID
export const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { note, description } = req.body;

    const existingNote = await ToDoList.findByPk(id);
    if (!existingNote) {
      return res.status(404).json({ message: "Note not found" });
    }

    await ToDoList.update({ note, description }, { where: { id } });

    const updatedNote = await ToDoList.findByPk(id);
    res.status(200).json({ message: "The note was successfully updated", data: updatedNote });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};

// Delete a note by ID
export const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;

    const note = await ToDoList.findByPk(id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    await ToDoList.destroy({ where: { id } });
    res.status(200).json({ message: "Note successfully deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
};
