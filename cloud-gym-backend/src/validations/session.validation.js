import { z } from "zod";

export const createSessionSchema = z.object({
  title: z.string().min(1, "Title is required"),

  trainerName: z.string().optional(),

  startTime: z.string().datetime(),

  endTime: z.string().datetime(),

  capacity: z.number().positive("Capacity must be greater than 0"),
});