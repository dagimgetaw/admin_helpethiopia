import { config } from "dotenv";

config({ path: ".env" });

export const { CLIENT_URL, USER_URL, PORT, DB_URL, JWT_SECRET, TOKEN_EXPIRY } =
  process.env;
