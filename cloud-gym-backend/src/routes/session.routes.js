import express from "express";
import { createSession,getSessions } from "../controllers/session.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { createSessionSchema } from "../validations/session.validation.js";
const router = express.Router();

 router.post(
  "/",
  validate(createSessionSchema),
  createSession
);
router.get("/", getSessions);

export default router;