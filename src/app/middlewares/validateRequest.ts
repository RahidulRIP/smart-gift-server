import { NextFunction, Request } from "express";
import { Response } from "express";
import { AnyZodObject } from "zod/v3";

const validateRequest = (schema: AnyZodObject) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
      });
      next();
    } catch (err: any) {
      return res.status(400).json({
        success: false,
        message: "Validation Error",
        error: err.errors,
      });
    }
  };
};
export default validateRequest;


