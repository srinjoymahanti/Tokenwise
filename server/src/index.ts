
import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import intakeRoutes from "./routes/intake.routes.js";
import costRoutes from "./routes/cost.routes.js";

const app = express();

app.use(cors({
  origin: env.CLIENT_URL,
}));

app.use(express.json({
  limit: "16kb",
}));

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "TokenWise API is running",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/intake", intakeRoutes);

app.use("/api/cost", costRoutes);

app.listen(env.PORT, () => {
  console.log(`TokenWise server running on port ${env.PORT}`);
});
