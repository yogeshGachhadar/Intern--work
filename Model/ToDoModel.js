import mongoose from "mongoose";

const toDoSchema = new mongoose.Schema(
  {
    note: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const ToDoList = mongoose.model("ToDoList", toDoSchema);

export default ToDoList;
