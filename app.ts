import express from "express";
import postRoutes from "./src/routes/noteRoutes.js";
import { notFoundMiddleware } from "./src/middlewares/notFoundMiddleware.js";
import { errorMiddleware } from "./src/middlewares/errorMiddleware.js";
import { logger } from "./src/config/logger.js";
import cors from "cors";

const app = express();

// Middleware to parse JSON
app.use(express.json());

app.use(cors());

// Routes
app.use("/api/notes", postRoutes);

app.get("/ping", (req, res) => {
  logger.info("Health check hit");
  res.json({ status: "ok" });
});

// Middlewares
app.use(notFoundMiddleware);
app.use(errorMiddleware);



export default app;
