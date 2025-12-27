import express from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import {
  createBooking,
  getAllBookings,
} from "../controllers/bookingController.js";

const router = express.Router();

router.post("/", authenticate, createBooking);
router.get("/", authenticate, getAllBookings);

export default router;
