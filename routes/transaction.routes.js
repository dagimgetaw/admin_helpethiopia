import { Router } from "express";
import { GetAllChapaTransaction } from "../controller/transaction.controller.js";
import { AuthToken } from "../middleware/auth.middleware.js";

const TransactionRoute = Router();

TransactionRoute.get(
  "/get-chapa-transaction",
  AuthToken,
  GetAllChapaTransaction,
);

export default TransactionRoute;
