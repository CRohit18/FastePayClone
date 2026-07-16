import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";
import * as dotenv from "dotenv";
import { SuperAdmin } from "./models/SuperAdmin.js";

dotenv.config();

const seed = async () => {
  await mongoose.connect(
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/fastopay",
  );

  const email = "superadmin@fastopay.com";
  const hashedPassword = await bcrypt.hash("superadmin123", 10);

  const superAdmin = await SuperAdmin.findOneAndUpdate(
    { email },
    {
      fullName: "System SuperAdmin",
      email,
      password: hashedPassword,
    },
    { upsert: true, new: true, setDefaultsOnInsert: true },
  );

  if (!superAdmin) {
    throw new Error("Failed to seed SuperAdmin");
  }

  const refreshToken = jwt.sign(
    { id: superAdmin._id.toString(), role: "superadmin" },
    process.env.REFRESH_TOKEN_SECRET || "fallback_refresh",
    {
      expiresIn: (process.env.REFRESH_TOKEN_EXPIRES ||
        "7d") as SignOptions["expiresIn"],
    },
  );

  superAdmin.refreshToken = await bcrypt.hash(refreshToken, 10);
  await superAdmin.save();

  console.log(
    "🎉 SuperAdmin seeded successfully! Email: superadmin@fastopay.com | Pass: superadmin123",
  );
  process.exit(0);
};

void seed();
