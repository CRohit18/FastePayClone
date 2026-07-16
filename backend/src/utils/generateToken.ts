import jwt from "jsonwebtoken";
import { Types } from "mongoose";

export const generateAccessToken = (
  userId: Types.ObjectId | string,
): string => {
  return jwt.sign(
    { id: userId },
    process.env.ACCESS_TOKEN_SECRET || "fallback_access",
    { expiresIn: "15m" },
  );
};

export const generateRefreshToken = (
  userId: Types.ObjectId | string,
): string => {
  return jwt.sign(
    { id: userId },
    process.env.REFRESH_TOKEN_SECRET || "fallback_refresh",
    { expiresIn: "7d" },
  );
};
