import express from "express";
import { bookVehicle,getAllBookings } from "../controller/bookingController.js";

const router = express.Router();

router.post("/bookings", bookVehicle);  // for post bookings
router.get("/bookings", getAllBookings); // for get bookings

export default router;
