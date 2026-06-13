import { apiClient } from "../api/client";
import type { Session } from "../types/session.types";

export const getSessions = async (): Promise<Session[]> => {
  const response = await apiClient.get("/sessions");

  return response.data;
};