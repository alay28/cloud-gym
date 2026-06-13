import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import dotenv from "dotenv";
dotenv.config();
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({
  adapter,
});
export const createSession = async (data) => {
  const { title, trainerName, startTime, endTime, capacity } = data;

  // basic validation
  if (!title || !startTime || !endTime || !capacity) {
    throw new Error("Missing required fields");
  }
  if (new Date(endTime) <= new Date(startTime)) {
    throw new Error("End time must be after start time");
  }
  return prisma.gymSession.create({
    data: {
      title,
      trainerName,
      startTime: new Date(startTime),
      endTime: new Date(endTime),
      capacity,
    },
  });
};
export const getSessions = async () => {
  const sessions = await prisma.gymSession.findMany({
  where: {
    startTime: {
      gte: new Date(),
    },
  },
  include: {
    bookings: true,
  },
  orderBy: {
    startTime: "asc",
  },
});

  return sessions.map((session) => {
    const bookedCount = session.bookings.length;

    return {
      id: session.id,
      title: session.title,
      trainerName: session.trainerName,
      startTime: session.startTime,
      endTime: session.endTime,
      capacity: session.capacity,
      availableSlots: session.capacity - bookedCount, // 👈 magic line
      createdAt: session.createdAt,
      updatedAt: session.updatedAt,
    };
  });
};  
