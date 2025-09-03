import express from "express";
import { addVehicle, getAvailableVehicles } from "../controller/vehicleController.js";

const router = express.Router();

router.post("/vehicles", addVehicle);     // Add new vehicle
router.get("/vehicles/search", getAvailableVehicles); // Search vehicles

export default router;
