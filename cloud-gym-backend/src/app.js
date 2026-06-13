import express from "express";
import cors from "cors";
import sessionRoutes from "./routes/session.routes.js";
import bookingRoutes from "./routes/booking.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";
const app = express();

app.use(cors());
app.use(express.json());
app.use("/sessions", sessionRoutes);
app.use("/bookings", bookingRoutes);
app.use(errorMiddleware);
export default app;