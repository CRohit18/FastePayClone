import { Document, Types } from "mongoose";

export interface IUser extends Document {
  _id: Types.ObjectId;
  fullName: string;
  email: string;
  mobile: string;
  password: string;
  securePin: string;
  projects: string[];
  budget: string[];
  createdAt: Date;
  updatedAt: Date;
}
