import { Schema, model, Document, Types } from "mongoose";

export interface ISuperAdmin extends Document {
  _id: Types.ObjectId;
  fullName: string;
  email: string;
  password: string;
  refreshToken: string | null;
  createdAt: Date;
  updatedAt: Date;
}

const superAdminSchema = new Schema<ISuperAdmin>(
  {
    fullName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
    refreshToken: { type: String, default: null },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_, ret) {
        const doc = ret as any;
        delete doc.password;
        delete doc.refreshToken;
        delete doc.__v;
        return ret;
      },
    },
  },
);

export const SuperAdmin = model<ISuperAdmin>("SuperAdmin", superAdminSchema);
