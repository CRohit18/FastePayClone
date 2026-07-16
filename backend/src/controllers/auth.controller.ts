import { Request, Response, NextFunction } from "express";
import * as authService from "../services/auth.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;
    const result = await authService.loginUserService(email, password);
    if (!result)
      return res
        .status(401)
        .json(ApiResponse.errorResponse("Invalid Credentials"));

    res.cookie("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      accessToken: result.accessToken,
      user: result.user,
    });
  } catch (err) {
    next(err);
  }
};

export const refresh = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token)
      return res
        .status(401)
        .json(ApiResponse.errorResponse("Invalid Credentials"));

    // This will now execute safely!
    const result = await authService.refreshSessionService(token);
    if (!result)
      return res
        .status(403)
        .json(ApiResponse.errorResponse("Invalid Credentials"));

    return res
      .status(200)
      .json({ success: true, accessToken: result.newAccessToken });
  } catch (err) {
    next(err);
  }
};

export const logout = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    res.clearCookie("refreshToken", {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });
    return res
      .status(200)
      .json(ApiResponse.successResponse("User logged out successfully"));
  } catch (err) {
    next(err);
  }
};
