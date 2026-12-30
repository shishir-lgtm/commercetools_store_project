
import type { Request, Response, NextFunction } from "express";
import logger from "../utility/logger.js";

const errorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const statusCode = error.statusCode || error.status || 500;

  logger.error(
    {
      method: req.method,
      url: req.originalUrl,
      statusCode,
      message: error.message,
      body: error.body,
      errors: error.errors,
    },
    "Request failed"
  );

  res.status(statusCode).json({
    success: false,
    message: error.message || "Internal server error",
    ...(error.body && { details: error.body }),
    ...(error.errors && { errors: error.errors }),
  });
};

export default errorHandler;
