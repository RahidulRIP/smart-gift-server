import { TUser } from "./user.interface.js";
import { User } from "./user.model.js";

const createUserIntoDB = async (userData: TUser) => {
  const result = await User.create(userData);
  return result;
};

const loginUser = async (payload: any) => {
  // ১. ইমেইল দিয়ে ইউজারকে খুঁজে বের করা (পাসওয়ার্ড সহ)
  const user = await User.findOne({ email: payload.email }).select('+password');

  if (!user) {
    throw new Error('User not found with this email!');
  }

  // ২. পাসওয়ার্ড চেক করা (মডেলের স্ট্যাটিক মেথড ব্যবহার করে)
  const isPasswordMatched = await (User as any).isPasswordMatched(
    payload.password,
    user.password,
  );

  if (!isPasswordMatched) {
    throw new Error('Password does not match!');
  }

  // পাসওয়ার্ড সিকিউরিটির জন্য রেসপন্স থেকে সরিয়ে ফেলা
  const userObject = user.toObject();
  // delete userObject.password;

  return {
    user: userObject,
  };
};

export const UserServices = {
  createUserIntoDB,
  loginUser,
};


