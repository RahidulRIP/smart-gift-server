import { Request, Response } from "express";
import { UserServices } from "./user.service.js";

const createUser = async (req: Request, res: Response) => {
  try {
    const userData = req.body;
    const result = await UserServices.createUserIntoDB(userData);

    return res.status(200).json({
      success: true,
      message: "User registered successfully!",
      data: result,
    });
  } catch (err: any) {
    return res.status(500).json({
      success: false,
      message: err.message || "Something went wrong",
      error: err,
    });
  }
};

const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await UserServices.loginUser(req.body);

    return res.status(200).json({
      success: true,
      message: 'User logged in successfully!',
      data: result,
    });
  } catch (err: any) {
    return res.status(401).json({
      success: false,
      message: err.message || 'Login failed',
    });
  }
};

export const userController = {
  createUser,
  loginUser,
};


