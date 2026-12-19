
import { Router } from "express";
import { rateLimit } from "express-rate-limit";
import { createIntake } from "../controllers/intake.controller.js";

const router = Router();

const intakeLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many AI requests. Try again later.",
    fallback: "manual",
  },
});

router.post("/", intakeLimiter, createIntake);

export default router;
