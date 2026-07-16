import bcrypt from "bcrypt";
import jwt, { Secret, SignOptions } from "jsonwebtoken";
import { SuperAdmin } from "../models/SuperAdmin.js";
import * as dotEnv from "dotenv";

dotEnv.config();

const ACCESS_TOKEN_SECRET: Secret = process.env.ACCESS_TOKEN_SECRET!;
const ACCESS_TOKEN_EXPIRES = process.env
  .ACCESS_TOKEN_EXPIRES as SignOptions["expiresIn"];
const REFRESH_ACCESS_TOKEN_SECRET: Secret = process.env.REFRESH_TOKEN_SECRET!;
const REFRESH_ACCESS_TOKEN_EXPIRES = process.env
  .REFRESH_TOKEN_EXPIRES as SignOptions["expiresIn"];

// Updated token generators to include Role
export const generateAccessToken = (
  userId: string,
  role: "superadmin",
): string => {
  return jwt.sign(
    { id: userId, role },
    ACCESS_TOKEN_SECRET || "fallback_access",
    { expiresIn: ACCESS_TOKEN_EXPIRES },
  );
};

export const generateRefreshToken = (
  userId: string,
  role: "superadmin",
): string => {
  return jwt.sign(
    { id: userId, role },
    REFRESH_ACCESS_TOKEN_SECRET || "fallback_refresh",
    { expiresIn: REFRESH_ACCESS_TOKEN_EXPIRES },
  );
};

export const loginUserService = async (
  email: string,
  plainTextPass: string,
) => {
  const account: any = await SuperAdmin.findOne({ email });

  if (!account) return null;

  // Verify password
  const isPasswordMatch = await bcrypt.compare(plainTextPass, account.password);
  if (!isPasswordMatch) return null;

  const accessToken = generateAccessToken(account._id.toString(), "superadmin");
  const refreshToken = generateRefreshToken(
    account._id.toString(),
    "superadmin",
  );

  const salt = await bcrypt.genSalt(10);
  account.refreshToken = await bcrypt.hash(refreshToken, salt);
  await account.save();

  return { accessToken, refreshToken, user: account, role: "superadmin" };
};

export const refreshSessionService = async (cookieRefreshToken: string) => {
  try {
    const decoded = jwt.verify(
      cookieRefreshToken,
      process.env.REFRESH_TOKEN_SECRET || "fallback_refresh",
    ) as { id: string };

    const user: any = await SuperAdmin.findById(decoded.id);

    if (!user || !user.refreshToken) return null;

    const isMatch = await bcrypt.compare(cookieRefreshToken, user.refreshToken);
    if (!isMatch) return null;

    const newAccessToken = jwt.sign(
      { id: user._id.toString(), role: "superadmin" },
      process.env.ACCESS_TOKEN_SECRET || "fallback_access",
      { expiresIn: "15m" },
    );

    return { newAccessToken };
  } catch {
    return null;
  }
};
