import express from "express";
import {createVehicle, getVehicle, assignDriver} from "../controllers/vehicle.controller.js";
import {rateLimiter} from "../middleware/rateLimiter.js";

const router = express.Router();

router.post("/add",rateLimiter,createVehicle);
router.get("/",getVehicle);
router.patch("/assign-driver/:vehicleId",assignDriver);

export default router;
