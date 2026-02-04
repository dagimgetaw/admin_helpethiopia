import { Router } from "express";
import { GetMessages } from "../controller/message.controller.js";
import { AuthToken } from "../middleware/auth.middleware.js";

const MessageRoute = Router();
MessageRoute.get("/get-message", AuthToken, GetMessages);

export default MessageRoute;
