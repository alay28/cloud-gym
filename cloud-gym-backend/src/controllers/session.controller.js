import * as sessionService from "../services/session.service.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createSession = asyncHandler(async (req, res) => {
  const session = await sessionService.createSession(req.body);

  return res.status(201).json(session);
});

export const getSessions = asyncHandler(async (req, res) => {
  const sessions = await sessionService.getSessions();

  return res.status(200).json(sessions);
});