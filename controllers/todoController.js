import prisma from "../utils/prismaClient.js";
import fs from "fs";
import path from "path";

const uploadsDir = path.join(process.cwd(), 'uploads');

export const getTodos = async (req, res) => {
    try {
        const todos = await prisma.todo.findMany({
            orderBy: { createdAt: 'desc' },
            include: { user: true }
        });
        res.json({ message: 'List of todos', todos });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

export const addTodo = async (req, res) => {
    try {
        const { title, userId } = req.body;
        const image = req.file ? req.file.filename : null;
        const uid = userId ? parseInt(userId) : 1;

        const todo = await prisma.todo.create({
            data: {
                title,
                image,
                userId: uid
            }
        });

        res.json({ message: 'Todo added', todo });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

export const updateTodo = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const { title, completed } = req.body;
        const todo = await prisma.todo.findUnique({ where: { id } });
        if (!todo) return res.status(404).json({ message: 'Todo not found' });

        const data = {};
        if (title !== undefined) data.title = title;
        if (completed !== undefined) data.completed = completed === 'true' || completed === true;
        if (req.file) {
            // remove old image if exists
            if (todo.image) {
                const oldPath = path.join(uploadsDir, todo.image);
                if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
            }
            data.image = req.file.filename;
        }

        const updated = await prisma.todo.update({ where: { id }, data });
        res.json({ message: 'Todo updated', todo: updated });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

export const deleteTodo = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const todo = await prisma.todo.findUnique({ where: { id } });
        if (!todo) return res.status(404).json({ message: 'Todo not found' });

        if (todo.image) {
            const p = path.join(uploadsDir, todo.image);
            if (fs.existsSync(p)) fs.unlinkSync(p);
        }

        await prisma.todo.delete({ where: { id } });
        res.json({ message: 'Todo deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};
