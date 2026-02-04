import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";

const AuthToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Access denied. No token provided.",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({
        success: false,
        message: "Token expired. Please login again.",
      });
    }

    return res.status(401).json({
      success: false,
      message: "Invalid token.",
    });
  }
};

const GenerateToken = (userId, email, isSuperAdmin) => {
  return jwt.sign({ userId, email, isSuperAdmin }, JWT_SECRET, {
    expiresIn: "1d",
  });
};

export { AuthToken, GenerateToken };
