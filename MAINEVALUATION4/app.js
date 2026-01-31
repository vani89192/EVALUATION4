import express from "express";
import dotenv from "dotenv";
import {logger} from "./middleware/logger.js";
import {notFound} from "./middleware/notFound.js";

import userRoutes from "./routes/user.routes.js";
import vehicleRoutes from "./routes/vehicle.routes.js";
import tripRoutes from "./routes/trip.routes.js";
import AnalyticsRoutes from "./controllers/analytics.controller.js";

dotenv.config();
const app=express();

app.use(express.json());
app.use(logger);

app.use("/users",userRoutes);
app.use("/vehicles",vehicleRoutes);
app.use("trips",tripRoutes);
app.use("/analytics",AnalyticsRoutes);

app.use(notFound);

app.listen(process.env.PORT,()=>
console.log("Server running")
);