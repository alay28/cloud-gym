import * as bookingService from "../services/booking.service.js";
import asyncHandler from "../utils/asyncHandler.js";

export const createBooking = asyncHandler(async (req, res) => {
  const booking = await bookingService.createBooking(req.body);

  return res.status(201).json(booking);
});

export const getBookings = asyncHandler(async (req, res) => {
  const { userId } = req.query;

  const bookings = await bookingService.getBookings(userId);

  return res.status(200).json(bookings);
});