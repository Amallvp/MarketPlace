import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { env } from "./config/envConstants.js";
import { connectDB } from "./config/db.js";
import authRoute from "./routes/authRoutes.js";
import enquiryRoute from "./routes/enquiryRoutes.js";
import bidRoute from "./routes/bidRoutes.js";
import assignmentRoute from "./routes/assignmentRoute.js";
import { initSocket } from "./socket/socket.js";
import http from "http";

const app = express();
const server = http.createServer(app);
initSocket(server);
const corsOptions = {
  origin: "*", // allowed origins
  methods: ["GET", "POST", "PUT", "DELETE"], // allowed methods
  allowedHeaders: ["Content-Type", "Authorization"], // allowed headers
  credentials: true, // allow cookies and auth headers
};

app.use(cors(corsOptions));
app.use(express.json());
dotenv.config();
connectDB();

app.use("/api/auth", authRoute);
app.use("/api/enquiry", enquiryRoute);
app.use("/api/bid", bidRoute);
app.use("/api/assign", assignmentRoute);

server.listen(env.PORT, () => {
  console.log(`Server is running on port ${env.PORT}`);
});
