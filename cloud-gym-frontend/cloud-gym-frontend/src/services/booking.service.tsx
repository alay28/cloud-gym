import { apiClient } from "../api/client";

export const createBooking = async (
  sessionId: string
) => {
  const response = await apiClient.post(
    "/bookings",
    {
      sessionId,
    }
  );

  return response.data;
};

export const getBookings = async () => {
  const response = await apiClient.get(
    "/bookings",
    {
      params: {
        userId: "user-101",
      },
    }
  );

  return response.data;
};