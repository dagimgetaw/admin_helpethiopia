import { Router } from "express";
import { GetSubscribeUser } from "../controller/subscribe.controller.js";

const SubscribeRoute = Router();

SubscribeRoute.get("/get-subscribed-user", GetSubscribeUser);

export default SubscribeRoute;
