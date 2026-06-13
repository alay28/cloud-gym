import express from "express";
import { createBooking ,getBookings} from "../controllers/booking.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { createBookingSchema } from "../validations/booking.validation.js";
const router = express.Router();

router.post("/", validate(createBookingSchema), createBooking);
router.get("/", getBookings);

export default router;