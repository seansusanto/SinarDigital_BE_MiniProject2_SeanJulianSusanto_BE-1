import express from "express";
import { getTodos, addTodo, updateTodo, deleteTodo } from "../controllers/todoController.js";
import upload from "../middlewares/upload.js";

const router = express.Router();

router.get("/todos", getTodos);
router.post("/todos", upload.single('image'), addTodo);
router.put("/todos/:id", upload.single('image'), updateTodo);
router.delete("/todos/:id", deleteTodo);

export default router;
