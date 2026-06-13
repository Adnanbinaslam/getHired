import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import ConnectDB from "./config/db.js";

import authRoutes from './routes/authRoutes.js';
import applicationRoutes from './routes/applicationRoutes.js';
import resumeRoutes from "./routes/resumeRoutes.js";
import documentRoutes from "./routes/documentRoutes.js";

dotenv.config();

const app = express();
app.use(express.json());

app.use(cors());
const PORT = process.env.PORT || 5000;
ConnectDB();

app.use('/api/auth', authRoutes);
app.use('/api/applications', applicationRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/documents", documentRoutes);

app.listen(PORT, () => {
  console.log(`server running at port ${PORT}`);
});


