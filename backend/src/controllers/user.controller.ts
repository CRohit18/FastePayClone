import { Request, Response, NextFunction } from "express";
import * as userService from "../services/user.service.js";
import { User } from "../models/User.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export const createUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const saved = await userService.createUserProfile(req.body);
    return res
      .status(201)
      .json(ApiResponse.successResponse("User created successfully", saved));
  } catch (err) {
    next(err);
  }
};

export const getUsers = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const search = (req.query.search as string) || "";

    const payload = await userService.queryAllUsers(page, limit, search);
    return res.status(200).json({ success: true, ...payload });
  } catch (err) {
    next(err);
  }
};

export const getSingleUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user)
      return res.status(404).json(ApiResponse.errorResponse("User not found"));
    return res
      .status(200)
      .json(ApiResponse.successResponse("User retrieved successfully", user));
  } catch (err) {
    next(err);
  }
};

export const updateUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const altered = await userService.updateUserProfile(
      req.params.id,
      req.body,
    );
    if (!altered)
      return res.status(404).json(ApiResponse.errorResponse("User not found"));
    return res
      .status(200)
      .json(ApiResponse.successResponse("User updated successfully", altered));
  } catch (err) {
    next(err);
  }
};

export const deleteUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const removed = await User.findByIdAndDelete(req.params.id);
    if (!removed)
      return res.status(404).json(ApiResponse.errorResponse("User not found"));
    return res
      .status(200)
      .json(ApiResponse.successResponse("User deleted successfully"));
  } catch (err) {
    next(err);
  }
};
