import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { env } from "./config/envConstants.js";
import { connectDB } from "./config/db.js";
import authRoute from "./routes/authRoutes.js";
import enquiryRoute from "./routes/enquiryRoutes.js";
import bidRoute from "./routes/bidRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());
dotenv.config();
connectDB();

app.use("/api/auth", authRoute);
app.use("/api/enquiry", enquiryRoute);
app.use ("/api/bid", bidRoute);

app.listen(env.PORT, () => {
  console.log("Server is running on port 3000");
});
