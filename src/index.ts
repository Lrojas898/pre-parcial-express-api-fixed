// src/index.ts
import express from "express";
import connectDB from "./db/database";
import boardRoutes from "./routes/board.routes";
import threadsRoutes from "./routes/threads.routes";

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
app.use(express.json());

// Conectar a la base de datos
connectDB();

// Rutas
app.use("/api/boards", boardRoutes);
app.use("/api/threads", threadsRoutes);

// Ruta de prueba
app.get("/", (req, res) => {
    res.json({ message: "API de Foro Compunet - Compunet III" });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});