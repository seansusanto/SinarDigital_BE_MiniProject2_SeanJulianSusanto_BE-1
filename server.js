import express from "express";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// serve uploaded files
app.use('/uploads', express.static('uploads'));

import todoRoutes from "./routes/todoRoutes.js";
app.use("/api", todoRoutes);

import userRoutes from "./routes/userRoutes.js";
app.use("/api", userRoutes);

import pageRoutes from "./routes/pageRoutes.js";
app.use("/", pageRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
