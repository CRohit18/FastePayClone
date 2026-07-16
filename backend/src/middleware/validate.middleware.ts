import { Request, Response, NextFunction } from "express";
import { User } from "../models/User.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export const validateUserCreate = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { fullName, email, mobile, password, securePin } = req.body;
    if (!fullName || !email || !mobile || !password || !securePin) {
      return res
        .status(400)
        .json(ApiResponse.errorResponse("Missing fields for registration"));
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res
        .status(400)
        .json(ApiResponse.errorResponse("Email already exists"));
    }

    next();
  } catch (err) {
    next(err);
  }
};

export const validateUserUpdate = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { fullName, email, mobile } = req.body;
    if (!fullName || !email || !mobile) {
      return res
        .status(400)
        .json(
          ApiResponse.errorResponse("Full Name, Email, and Mobile are required"),
        );
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existing = await User.findOne({
      email: normalizedEmail,
      _id: { $ne: req.params.id },
    });
    if (existing) {
      return res
        .status(400)
        .json(ApiResponse.errorResponse("Email already exists"));
    }

    next();
  } catch (err) {
    next(err);
  }
};
