import bcrypt from "bcrypt";
import { User } from "../models/User.js";

export const createUserProfile = async (userData: any) => {
  const salt = await bcrypt.genSalt(10);
  userData.password = await bcrypt.hash(userData.password, salt);
  userData.securePin = await bcrypt.hash(userData.securePin, salt);

  const newUser = new User(userData);
  return await newUser.save();
};

export const queryAllUsers = async (
  page: number,
  limit: number,
  search: string,
) => {
  const queryFilter: any = {};
  if (search) {
    queryFilter.fullName = { $regex: search, $options: "i" };
  }

  const skipAmount = (page - 1) * limit;
  const total = await User.countDocuments(queryFilter);
  const users = await User.find(queryFilter).skip(skipAmount).limit(limit);

  return { users, total, page, limit };
};

export const updateUserProfile = async (id: string, updateBody: any) => {
  const user = await User.findById(id);
  if (!user) return null;

  const salt = await bcrypt.genSalt(10);
  if (updateBody.password) {
    updateBody.password = await bcrypt.hash(updateBody.password, salt);
  } else {
    delete updateBody.password;
  }

  if (updateBody.securePin) {
    updateBody.securePin = await bcrypt.hash(updateBody.securePin, salt);
  } else {
    delete updateBody.securePin;
  }

  return await User.findByIdAndUpdate(id, { $set: updateBody }, { new: true });
};
