import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { ApiResponse } from "../utils/ApiResponse.js";

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    role: "superadmin" | "user";
  };
}

// 1. Verifies the JWT is active and valid
export const verifyJWT = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json(ApiResponse.errorResponse("Invalid Credentials"));
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET || "fallback_access",
    ) as { id: string; role: "superadmin" | "user" };
    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (error) {
    return res
      .status(401)
      .json(ApiResponse.errorResponse("Invalid Credentials"));
  }
};

// 2. Strict Role Guard: Blocks access unless the user is a SuperAdmin
export const requireSuperAdmin = (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
) => {
  if (!req.user || req.user.role !== "superadmin") {
    return res
      .status(403)
      .json(
        ApiResponse.errorResponse(
          "Access Forbidden: Only SuperAdmins can execute this action.",
        ),
      );
  }
  next();
};
