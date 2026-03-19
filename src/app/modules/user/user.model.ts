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
      enum: ["IN_PROGRESS", "BLOCKED"],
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

  user.password = await bcrypt.hash(
    user.password,
    Number(config.bcrypt_salt_rounds),
  );

  next();
});

userSchema.post("save", (doc, next) => {
  doc.password = "";
  next();
});
export const User = model<TUser>("User", userSchema);
