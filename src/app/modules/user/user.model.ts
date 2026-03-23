import { model, Schema } from "mongoose";
import { TUser } from "./user.interface.js";
import bcrypt from "bcrypt";
import config from "../../config/index.js";

const userSchema = new Schema<TUser>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      select: 0,
    },
    role: {
      type: String,
      enum: ["USER", "ADMIN"],
      default: "USER",
    },
    status: {
      type: String,
      enum: ["IN-PROGRESS", "BLOCKED"],
      default: "IN-PROGRESS",
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

userSchema.pre("save", async function (next: any) {
  const user = this;

  // শুধুমাত্র পাসওয়ার্ড নতুন হলে বা চেঞ্জ হলেই হ্যাশ করবে
  if (!user.isModified('password')) {
    return next();
  }

  user.password = await bcrypt.hash(
    user.password,
    Number(config.bcrypt_salt_rounds),
  );
});

userSchema.post("save", function (doc) {
  doc.password = "";
});

// ইউজারের পাসওয়ার্ড চেক করার জন্য স্ট্যাটিক মেথড (Manual Comparison)
userSchema.statics.isPasswordMatched = async function (
  plainTextPassword,
  hashedPassword,
) {
  return await bcrypt.compare(plainTextPassword, hashedPassword);
};

export const User = model<TUser>("User", userSchema);
