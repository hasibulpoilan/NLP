import { Router } from "express";
import { analyzeWords } from "../controllers/analyzeController.js";

const router = Router();

router.post("/analyze", analyzeWords);

export default router;
