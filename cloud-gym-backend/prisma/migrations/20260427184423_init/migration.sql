-- CreateTable
CREATE TABLE "GymSession" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "trainerName" TEXT,
    "startTime" TIMESTAMP(3) NOT NULL,
    "endTime" TIMESTAMP(3) NOT NULL,
    "capacity" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "GymSession_pkey" PRIMARY KEY ("id")
);
