import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

router.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "../views/index.html"));
});

router.get("/form", (req, res) => {
    res.sendFile(path.join(__dirname, "../views/form.html"));
});

router.get("/list", (req, res) => {
    res.sendFile(path.join(__dirname, "../views/list.html"));
});

export default router;
