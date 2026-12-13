import express from "express";
import cors from "cors";
import apiRoutes from "./src/routes/index.js";
import { ErrorHandler } from "./src/middlewares/errorHandler.js";

const app = express();

// Global middleware (disregard any specific route cause...)
app.use(cors());
app.use(express.json());

// API routing is here
app.use("/api", apiRoutes);

// Global middleware error handling
app.use(ErrorHandler);

export default app;