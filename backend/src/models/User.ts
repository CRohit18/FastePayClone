import { Schema, model } from "mongoose";
import { IUser } from "../types/index.js";

const userSchema = new Schema<IUser>(
  {
    fullName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    mobile: { type: String, required: true, trim: true },
    password: { type: String, required: true },
    securePin: { type: String, required: true },
    projects: { type: [String], default: [] },
    budget: { type: [String], default: [] },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_, ret) {
        const doc = ret as any;
        delete doc.password;
        delete doc.securePin;
        delete doc.__v;
        return ret;
      },
    },
  },
);

export const User = model<IUser>("User", userSchema);
