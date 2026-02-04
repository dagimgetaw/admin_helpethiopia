import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { CLIENT_URL, USER_URL } from "./config/env.js";
import ConnectDB from "./database/mongodb.js";
import dotenv from "dotenv";
import MessageRoute from "./routes/message.routes.js";
import VolunteerRoute from "./routes/volnteer.routes.js";
import BlogRoute from "./routes/blog.routes.js";
import AuthRoute from "./routes/auth.routes.js";
import TransactionRoute from "./routes/transaction.routes.js";
import SubscribeRoute from "./routes/subscribe.routes.js";

import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const PORT = process.env.PORT || 5000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(
  cors({
    origin: [CLIENT_URL, USER_URL].filter(Boolean),
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.static("public"));

app.use("/api/v1", MessageRoute);
app.use("/api/v1", VolunteerRoute);
app.use("/api/v1", BlogRoute);
app.use("/api/v1", AuthRoute);
app.use("/api/v1", TransactionRoute);
app.use("/api/v1", SubscribeRoute);

app.use("/Images", express.static(path.join(__dirname, "public/images")));

app.get("/", (req, res) => {
  res.send("Welcome to Help Ethiopia Admin API");
});

const startServer = async () => {
  try {
    await ConnectDB();
    app.listen(PORT, () => console.log(`Backend API running on port ${PORT}`));
  } catch (err) {
    console.error("Server failed to start:", err);
    process.exit(1);
  }
};

startServer();
