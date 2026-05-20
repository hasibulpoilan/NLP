import express from "express";
import corsOptions from "./config/cors.js";
import analyzeRoutes from "./routes/analyzeRoutes.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(corsOptions);
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "semantic-similarity-analyzer-backend" });
});

app.use("/api", analyzeRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
