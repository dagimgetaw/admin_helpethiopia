import { Router } from "express";
import {
  GetRegisteredUsers,
  GetRegisteredUserById,
} from "../controller/volnteer.controller.js";
import { AuthToken } from "../middleware/auth.middleware.js";

const VolunteerRoute = Router();

VolunteerRoute.get("/get-registered-users", AuthToken, GetRegisteredUsers);
VolunteerRoute.get(
  "/get-registered-users/:id",
  AuthToken,
  GetRegisteredUserById,
);

export default VolunteerRoute;
