import express from "express";
import { userController } from "./user.controller.js";


const router = express.Router();

// এখানে আমরা POST মেথড ব্যবহার করব কারণ আমরা নতুন ডাটা পাঠাচ্ছি
router.post(
    "/register", 
    userController.createUser,


);

// সরাসরি কন্ট্রোলারে পাঠিয়ে দিচ্ছি (যেহেতু Zod নেই)
router.post('/login', userController.loginUser);

export const UserRoutes = router;
