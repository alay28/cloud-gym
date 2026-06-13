export type Booking = {
  bookingId: string;

  bookedAt: string;

  session: {
    id: string;

    title: string;

    trainerName?: string;

    startTime: string;

    endTime: string;

    capacity: number;
  };
};