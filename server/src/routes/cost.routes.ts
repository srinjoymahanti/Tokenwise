import { Router } from "express";

import {
  analyzeCosts
} from "../controllers/cost.controller.js";

const router = Router();

router.post("/analyze", analyzeCosts);

export default router;