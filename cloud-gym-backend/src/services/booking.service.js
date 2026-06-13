import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({
  adapter,
});

export const createBooking = async (data) => {
  const userId = "user-101";
  const { sessionId } = data;

  // 1. Check if session exists
  const session = await prisma.gymSession.findUnique({
    where: { id: sessionId },
  });

  if (!session) {
    throw new AppError("Session not found", 404);
  }

  // 2. Check duplicate booking
  const existingBooking = await prisma.booking.findUnique({
    where: {
      userId_sessionId: {
        userId,
        sessionId,
      },
    },
  });

  if (existingBooking) {
    throw new AppError("User already booked this session", 400);
  }

  // 3. Count current bookings
  const bookingCount = await prisma.booking.count({
    where: { sessionId },
  });

  // 4. Check capacity
  if (bookingCount >= session.capacity) {
    throw new AppError("Session is fully booked", 400);
  }

  // 5. Create booking
  return prisma.booking.create({
    data: {
      userId,
      sessionId,
    },
  });
};
export const getBookings = async (userId) => {
  if (!userId) {
    throw new AppError("userId is required", 400);
  }

  const bookings = await prisma.booking.findMany({
    where: {
      userId,
    },
    include: {
      session: true,
    },
  });

  return bookings.map((booking) => ({
    bookingId: booking.id,
    bookedAt: booking.createdAt,

    session: {
      id: booking.session.id,
      title: booking.session.title,
      trainerName: booking.session.trainerName,
      startTime: booking.session.startTime,
      endTime: booking.session.endTime,
      capacity: booking.session.capacity,
    },
  }));
};