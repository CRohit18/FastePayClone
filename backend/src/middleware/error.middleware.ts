import { Request, Response, NextFunction } from "express";
import { ApiResponse } from "../utils/ApiResponse.js";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const message = err.message || "Internal Server Error";
  return res
    .status(err.statusCode || 500)
    .json(ApiResponse.errorResponse(message));
};
