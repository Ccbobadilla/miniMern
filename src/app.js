import express  from 'express';
import cors from 'cors';//permite conectar el backend con el frontend

import taskRoutes from './routes/task.routers.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({ ok: true, message :"API Corriendo" });
});

app.use("/api/task", taskRoutes);

export default app;



