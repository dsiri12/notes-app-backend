import type { Request, Response, NextFunction } from "express";
// import { logger } from "../config/logger";

export function errorMiddleware(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error(err);

  res.status(500).json({
    message: "Internal server error",
  });
}
